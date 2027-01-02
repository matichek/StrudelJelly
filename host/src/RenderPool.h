// Worker threads that help the audio thread run one block's plugin chains in parallel. A job is a function every
// participating thread calls; it returns once there is nothing left for any of them to claim.
#pragma once
#include <juce_core/juce_core.h>
#include <atomic>
#include <memory>
#include <thread>
#include <vector>

namespace jelly {

class RenderPool {
public:
  struct Job {
    virtual ~Job() = default;
    virtual void work() = 0;
  };

  ~RenderPool() {
    quit.store(true);
    wake();
    for (auto& w : workers) w->stopThread(2000);
  }

  // message thread, before the first run()
  void start(int count) {
    if (!workers.empty()) return;
    for (int i = 0; i < count; ++i) {
      auto w = std::make_unique<Worker>(*this, i);
      if (!w->startRealtimeThread(juce::Thread::RealtimeOptions{}.withPriority(9))) w->startThread(juce::Thread::Priority::highest);
      workers.push_back(std::move(w));
    }
  }

  // audio thread: runs the job on every thread, including this one; no worker touches it after this returns
  void run(Job& j) {
    if (workers.empty()) {
      j.work();
      return;
    }
    job.store(&j);
    wake();
    j.work();
    job.store(nullptr);
    while (active.load() != 0) std::this_thread::yield();
  }

private:
  class Worker : public juce::Thread {
  public:
    Worker(RenderPool& p, int i) : juce::Thread("jelly-audio-" + juce::String(i)), pool(p) {}
    void run() override {
      juce::ScopedNoDenormals noDenormals;
      uint32_t seen = 0;
      while (!pool.quit.load()) {
        pool.generation.wait(seen);
        seen = pool.generation.load();
        pool.active.fetch_add(1);
        if (auto* j = pool.job.load()) j->work();
        pool.active.fetch_sub(1);
      }
    }

  private:
    RenderPool& pool;
  };

  void wake() {
    generation.fetch_add(1);
    generation.notify_all();
  }

  std::vector<std::unique_ptr<Worker>> workers;
  std::atomic<Job*> job { nullptr };
  std::atomic<uint32_t> generation { 0 };
  std::atomic<int> active { 0 };
  std::atomic<bool> quit { false };
};

} // namespace jelly
