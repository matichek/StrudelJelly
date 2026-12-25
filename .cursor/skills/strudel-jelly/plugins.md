# Installed VST plugins

Snapshot from the Strudel Jelly scan cache (2026-12-25). Re-check `%APPDATA%\Strudel Jelly\vst-plugins.json` after installing plugins or Rescan. Rebuild this file with `node .cursor/skills/strudel-jelly/_build-plugins.mjs`.

Use the **name** column in `vst("...")`. Paths are rejected. If VST3 and VST2 share a name, the app loads VST3.

| | |
| --- | --- |
| Catalogue names | 94 |
| Synths | 32 |
| Effects | 62 |
| Scan files | 150 |
| Skipped files | 3 |

## Synths — play with `.s("entry")`

| Name | Vendor | Format | Category | Params |
| --- | --- | --- | --- | --- |
| `Alev Lenz - 3` | SA Recordings | VST3 | Instrument / Synth | 7 |
| `Alev Lenz - 3 (64 Bit)` | SA Recordings | VST2 | Synth | 6 |
| `BBC Symphony Orchestra` | Spitfire Audio | VST3 | Instrument / Synth | 46 |
| `BBC Symphony Orchestra (64 Bit)` | Spitfire Audio | VST2 | Synth | 36 |
| `DecentSampler` | Decidedly | VST3 | Instrument / Synth | 33 |
| `Dubler Midi Capture` | Vochlea | VST3 | Instrument / Synth | 1 |
| `Helm` | Matt Tytel | VST3 | Instrument / Synth | 141 |
| `helm` | Matt Tytel | VST2 | Synth | 139 |
| `helm64` | Matt Tytel | VST2 | Synth | 139 |
| `Iota Mini` | AngelicVibes | VST3 | Instrument | 94 |
| `Klimper Main` | polydigm | VST3 | Instrument | 1 |
| `Klimper Track` | polydigm | VST3 | Instrument | 1 |
| `Komplete Kontrol` | Native Instruments GmbH | VST2 | Synth | 1195 |
| `Kontakt` | Native Instruments | VST3 | Instrument | 528 |
| `Kontakt 7` | Native Instruments | VST3 | Instrument | 2065 |
| `Kontakt 8` | Native Instruments | VST3 | Instrument | 2065 |
| `LABS` | Spitfire Audio | VST3 | Instrument / Synth | 49 |
| `LABS (64 Bit)` | Spitfire Audio | VST2 | Synth | 48 |
| `Lofi Panda 3` | Clark Audio | VST3 | Instrument | 1 |
| `Maschine 2` | Native Instruments | VST3 | Instrument | 144 |
| `Massive` | Native Instruments | VST3 | Instrument / Synth | 149 |
| `MNDALA 2` | MNTRA | VST3 | Instrument / Synth | 4 |
| `Musio` | MUSIO | VST3 | Instrument | 1 |
| `Originals - Intimate Strings` | Spitfire Audio | VST3 | Instrument / Synth | 12 |
| `Originals - Intimate Strings (64 Bit)` | Spitfire Audio | VST2 | Synth | 11 |
| `Reaktor 6` | Native Instruments | VST3 | Instrument | 1016 |
| `Serum` | Xfer Records | VST3 | Instrument / Synth | 317 |
| `Serum 2` | Xfer Records | VST3 | Instrument / Synth | 541 |
| `Serum_x64` | Xfer Records | VST2 | Synth | 316 |
| `Splice Bridge` | Splice | VST3 | Instrument | 1 |
| `Splice INSTRUMENT` | Splice | VST3 | Instrument / Synth | 577 |
| `Splice Sounds` | Splice | VST3 | Instrument | 1 |

## Effects — route with `.fx("entry")` or `.fx(vst("..."))`

| Name | Vendor | Format | Category | Params |
| --- | --- | --- | --- | --- |
| `Graillon 2` | Auburn Sounds | VST3 | Fx / Pitch Shift | 39 |
| `Graillon 2-64` | Auburn Sounds | VST2 | Effect | 38 |
| `Guitar Rig 5` | Native Instruments GmbH | VST2 | Effect | 512 |
| `Limiter6-x64` | Vladislav Goncharov | VST2 | Effect | 32 |
| `MAGC` | MeldaProduction | VST3 | Fx / Dynamics | 10 |
| `MAnalyzer` | MeldaProduction | VST3 | Fx / Tools | 6 |
| `MAutopan` | MeldaProduction | VST3 | Fx / Modulation | 16 |
| `MAutoPitch` | MeldaProduction | VST3 | Fx / Pitch Shift | 28 |
| `MBandPass` | MeldaProduction | VST3 | Fx / Filter | 18 |
| `MBitFun` | MeldaProduction | VST3 | Fx / Distortion | 98 |
| `MCCGenerator` | MeldaProduction | VST3 | Fx / Tools | 49 |
| `MChannelMatrix` | MeldaProduction | VST3 | Fx / Tools | 260 |
| `MCharmVerb` | MeldaProduction | VST3 | Fx / Reverb | 33 |
| `MComb` | MeldaProduction | VST3 | Fx / Filter | 71 |
| `MCompressor` | MeldaProduction | VST3 | Fx / Dynamics | 20 |
| `MConvolutionEZ` | MeldaProduction | VST3 | Fx / Reverb | 11 |
| `MEqualizer` | MeldaProduction | VST3 | Fx / EQ | 53 |
| `MFlanger` | MeldaProduction | VST3 | Fx / Modulation | 26 |
| `MFreeformPhase` | MeldaProduction | VST3 | Fx / Tools | 6 |
| `MFreqShifter` | MeldaProduction | VST3 | Fx / Modulation | 20 |
| `MLoudnessAnalyzer` | MeldaProduction | VST3 | Fx / Tools | 10 |
| `MMetronome` | MeldaProduction | VST3 | Fx / Tools | 24 |
| `MNoiseGenerator` | MeldaProduction | VST3 | Fx / Tools | 58 |
| `MNotepad` | MeldaProduction | VST3 | Fx / Tools | 5 |
| `MOscillator` | MeldaProduction | VST3 | Fx / Tools | 18 |
| `MOscilloscope` | MeldaProduction | VST3 | Fx / Tools | 4 |
| `MPhaser` | MeldaProduction | VST3 | Fx / Modulation | 23 |
| `MRatio` | MeldaProduction | VST3 | Fx / Tools | 13 |
| `MRatioMB` | MeldaProduction | VST3 | Fx / Tools | 132 |
| `MRecorder` | MeldaProduction | VST3 | Fx / Tools | 14 |
| `MRingModulator` | MeldaProduction | VST3 | Fx / Modulation | 19 |
| `MSaturator` | MeldaProduction | VST3 | Fx / Distortion | 24 |
| `MSpectralPan` | MeldaProduction | VST3 | Fx / Stereo | 44 |
| `MStereoExpander` | MeldaProduction | VST3 | Fx / Stereo | 14 |
| `MStereoScope` | MeldaProduction | VST3 | Fx / Stereo | 4 |
| `MTremolo` | MeldaProduction | VST3 | Fx / Modulation | 17 |
| `MTuner` | MeldaProduction | VST3 | Fx / Tools | 27 |
| `MUtility` | MeldaProduction | VST3 | Fx / Tools | 40 |
| `MVibrato` | MeldaProduction | VST3 | Fx / Modulation | 20 |
| `MWaveFolder` | MeldaProduction | VST3 | Fx / Distortion | 16 |
| `MWaveShaper` | MeldaProduction | VST3 | Fx / Distortion | 31 |
| `neutone` | Qosmo | VST3 | Fx | 9 |
| `Raum` | Native Instruments | VST3 | Fx / Reverb | 19 |
| `reacomp-standalone` | Cockos | VST2 | Effect | 19 |
| `reacontrolmidi-standalone` | Cockos | VST2 | Effect | 15 |
| `readelay-standalone` | Cockos | VST2 | Effect | 12 |
| `reaeq-standalone` | Cockos | VST2 | Effect | 12 |
| `reafir_standalone` | Cockos | VST2 | Effect | 7 |
| `reagate-standalone` | Cockos | VST2 | Effect | 19 |
| `reajs` | Cockos | VST2 | Effect | 64 |
| `Reaktor 6 FX` | Native Instruments | VST3 | Fx | 1016 |
| `reastream-standalone` | Cockos | VST2 | Effect | 1 |
| `reaxcomp-standalone` | Cockos | VST2 | Effect | 48 |
| `Replika` | Native Instruments | VST3 | Fx / Delay | 20 |
| `Serum 2 FX` | Xfer Records | VST3 | Fx | 541 |
| `SerumFX` | Xfer Records | VST2 | Effect | 315 |
| `SerumFX_x64` | Xfer Records | VST2 | Effect | 315 |
| `Splice Sounds Listener` | Splice | VST3 | Fx / Analyzer | 1 |
| `Supercharger` | Native Instruments | VST3 | Fx / Dynamics | 8 |
| `ValhallaFreqEcho_x64` | Valhalla DSP, LLC | VST2 | Effect | 8 |
| `ValhallaSupermassive_x64` | Valhalla DSP, LLC | VST2 | Effect | 18 |
| `Vinyl` | iZotope | VST3 | Fx / Distortion | 17 |

## Handy picks

| Job | Use |
| --- | --- |
| Main synth | `Serum`, `Serum 2`, `Massive`, `Helm` |
| Sampler / ROMpler | `Kontakt 8`, `LABS`, `DecentSampler`, `BBC Symphony Orchestra`, `Originals - Intimate Strings` |
| Reverb | `Raum`, `MCharmVerb`, `MConvolutionEZ`, `ValhallaSupermassive_x64` |
| Delay | `Replika`, `readelay-standalone`, `ValhallaFreqEcho_x64` |
| EQ / filter | `MEqualizer`, `reaeq-standalone`, `MBandPass`, `MComb` |
| Dynamics | `MCompressor`, `Supercharger`, `MAGC`, `reacomp-standalone`, `Limiter6-x64`, `reagate-standalone` |
| Distortion / colour | `MSaturator`, `MWaveShaper`, `MWaveFolder`, `MBitFun`, `Vinyl`, `Guitar Rig 5` |
| Modulation | `MFlanger`, `MPhaser`, `MTremolo`, `MVibrato`, `MAutopan` |
| Pitch | `Graillon 2`, `MAutoPitch` |
| Stereo | `MStereoExpander`, `MSpectralPan` |

## Name aliases (same product, different scan name)

Prefer the catalogue name on the left.

| Use this | Also scanned as |
| --- | --- |
| `Helm` | `helm`, `helm64` (VST2) |
| `Serum` | `Serum_x64` (VST2) |
| `Serum 2 FX` | `SerumFX`, `SerumFX_x64` (VST2) |
| `Kontakt` | VST2 `Kontakt` still listed separately from VST3 |
| `LABS` | `LABS (64 Bit)` |
| `BBC Symphony Orchestra` | `BBC Symphony Orchestra (64 Bit)` |
| `Originals - Intimate Strings` | `Originals - Intimate Strings (64 Bit)` |
| `Alev Lenz - 3` | `Alev Lenz - 3 (64 Bit)` |
| `Graillon 2` | `Graillon 2-64` (VST2 extra name) |

## Param keys (for `vst(..., { key: value })` and `.set()`)

Full key lists live in [plugins.json](plugins.json). Short lists below skip `bypass`. Plugins with huge maps (Kontakt, Reaktor, Guitar Rig, Serum) only show a starter slice — hover the plugin in the app for the rest.

- **Graillon 2** (effect, 39): `leadGain`, `p2ndSubOctaveAmount`, `p2ndSubFifthAmount`, `p1stSubOctaveAmount`, `p1stSubFifthAmount`, `dryWet`, `dryMix`, `lowCutFrequency`, `outputLevel`, `placebo`, `bitdepth`, `quantize`, …
- **Graillon 2-64** (effect, 38): `leadGain`, `p2ndSubOctaveAmount`, `p2ndSubFifthAmount`, `p1stSubOctaveAmount`, `p1stSubFifthAmount`, `dryWet`, `dryMix`, `lowCutFrequency`, `outputLevel`, `placebo`, `bitdepth`, `quantize`, …
- **Guitar Rig 5** (effect, 512): `p001`, `p002`, `p003`, `p004`, `p005`, `p006`, `p007`, `p008`, `p009`, `p010`, `p011`, `p012`, `rackInputGain`, `preDryVolume`, `preWetVolume`, `preMix`, …
- **Limiter6-x64** (effect, 32): `mode`, `rGain`, `rRatio`, `rAttack`, `rReleas`, `rDryMix`, `rMS`, `pGain`, `pThresh`, `pMode`, `pType`, `pSpeed`, `cGain`, `cThresh`, `output`, `ceiling`, …
- **MAGC** (effect, 10): `gainIn`, `gainOut`, `range`, `speed`, `psychoAcousticPrefiltering`, `presetTriggerPrevious`, `presetTriggerNext`, `setOutputGain`, `program`
- **MAnalyzer** (effect, 6): `basicSettingsAverageLength`, `basicSettingsSmoothness`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MAutopan** (effect, 16): `depth`, `rate`, `panLaw`, `lFOOverride`, `synchronizationSynchronization`, `synchronizationLength`, `synchronizationType`, `synchronizationPhase`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MAutoPitch** (effect, 28): `automaticTuningDepth`, `automaticTuningSpeed`, `automaticTuningDetune`, `effectsDryWet`, `effectsWidth`, `effectsKeepFormants`, `effectsFormantShift`, `detectorThreshold`, `detectorStabilization`, `detectorMinFrequency`, `detectorMaxFrequency`, `c`, `automaticTuningBaseFrequency`, …
- **MBandPass** (effect, 18): `dryWet`, `gain`, `highPassFilterHighPassFilter`, `highPassFilterFrequency`, `highPassFilterQ`, `highPassFilterSlope`, `lowPassFilterLowPassFilter`, `lowPassFilterFrequency`, `lowPassFilterQ`, `lowPassFilterSlope`, `modulatorsMod1AutomatedValue`, `modulatorsMod2AutomatedValue`, `param1`, `param2`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MBitFun** (effect, 98): `inputGain`, `outputGain`, `dryWet`, `globalsSideChain`, `globalsAGC`, `globalsDCBlocker`, `globalsBits`, `globalsDelay`, `globalsLowPass`, `synchronizationSynchronization`, `synchronizationLength`, `synchronizationType`, …
- **MCCGenerator** (effect, 49): `cC1CC1`, `cC1Value`, `cC1Controller`, `cC1Channel`, `cC2CC2`, `cC2Value`, `cC2Controller`, `cC2Channel`, `cC3CC3`, `cC3Value`, `cC3Controller`, `cC3Channel`, …
- **MChannelMatrix** (effect, 260): `p11Input1`, `p11Input1Volume`, `p12Input1`, `p12Input1Volume`, `p13Input1`, `p13Input1Volume`, `p14Input1`, `p14Input1Volume`, `p15Input1`, `p15Input1Volume`, `p16Input1`, `p16Input1Volume`, …
- **MCharmVerb** (effect, 33): `param1`, `param2`, `param3`, `param4`, `globalsDryWet`, `globalsLength`, `globalsSize`, `globalsLowCut`, `globalsHighCut`, `globalsPredelay`, `globalsGain`, `globalsWidening`, `globalsDampLowFrequency`, `globalsDampLowGain`, `globalsDampHighFrequency`, `globalsDampHighGain`, …
- **MComb** (effect, 71): `dryWet`, `outputGain`, `filter1Filter1`, `filter1Gain`, `filter1Frequency`, `filter1Feedback`, `filter1Panorama`, `filter1MinFrequency`, `filter1MaxFrequency`, `filter1LimiterAttack`, `filter1LimiterRelease`, `filter1InvL`, `filter2Gain`, `filter2Frequency`, `filter2Feedback`, `filter2MinFrequency`, `filter2MaxFrequency`, `filter3Gain`, `filter3Frequency`, `filter3Feedback`, `filter3MinFrequency`, `filter3MaxFrequency`, `filter4Gain`, `filter4Frequency`, …
- **MCompressor** (effect, 20): `gain`, `outputGain`, `attack`, `release`, `rMSLength`, `threshold`, `ratio`, `kneeMode`, `kneeSize`, `linkChannels`, `maximizeTo0dB`, `customShape`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MConvolutionEZ** (effect, 11): `dryWet`, `widening`, `highPass`, `lowPass`, `impulseResponseFileFile`, `presetTriggerPrevious`, `presetTriggerNext`, `normalizeIRLoudness`, `predelay`, `program`
- **MEqualizer** (effect, 53): `dryWet`, `gain`, `softSaturation`, `eQ1Enable1`, `eQ1Frequency1`, `eQ1Gain1`, `eQ1Q1`, `eQ1Type1`, `eQ1Harmonics1`, `eQ1HarmonicsSemitones1`, `eQ2Enable2`, `eQ2Frequency2`, `eQ2Gain2`, `eQ3Frequency3`, `eQ3Gain3`, `eQ4Frequency4`, `eQ4Gain4`, `eQ5Frequency5`, `eQ5Gain5`, `eQ6Frequency6`, `eQ6Gain6`, …
- **MFlanger** (effect, 26): `mode`, `depth`, `range`, `rate`, `feedback`, `phaseDifference`, `lFOOverride`, `delay`, `minFrequency`, `maxFrequency`, `jet`, `jetPhase`, `saturation`, …
- **MFreeformPhase** (effect, 6): `quality`, `presetTriggerPrevious`, `presetTriggerNext`, `depth`, `program`
- **MFreqShifter** (effect, 20): `dryWet`, `shift`, `width`, `feedback`, `delay`, `character`, `prefiltering`, `synchronizationSynchronization`, `synchronizationLength`, `synchronizationType`, `synchronizationReserved`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `synchronizationCount`, `program`
- **MLoudnessAnalyzer** (effect, 10): `settingsMode`, `settingsTarget`, `settingsOffset`, `settingsLimit`, `settingsGain`, `settingsResetMode`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MMetronome** (effect, 24): `visualisationVisualisation`, `visualisationIndicator`, `visualisationMovement`, `visualisationBlinking`, `soundSound`, `soundTone`, `soundLength`, `soundVolume`, `soundGain1st`, `soundFrequency`, `soundPitch`, `soundPitch1st`, `soundWidth`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `soundToneFirst`, `soundWhichIsFirst`, `speed`, `program`
- **MNoiseGenerator** (effect, 58): `dry`, `wet`, `mode`, `probability`, `modulatorsMod1AutomatedValue`, `modulatorsMod2AutomatedValue`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `dryWet`, `eQ1Frequency1`, `eQ1Gain1`, `eQ2Frequency2`, `eQ2Gain2`, `eQ3Frequency3`, `eQ3Gain3`, `eQ4Frequency4`, `eQ4Gain4`, `eQ5Frequency5`, `eQ5Gain5`, `eQ6Frequency6`, …
- **MNotepad** (effect, 5): `scroll`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MOscillator** (effect, 18): `dry`, `wet`, `octaves`, `semitones`, `cents`, `pitch`, `width`, `frequency`, `modulatorsMod1AutomatedValue`, `modulatorsMod2AutomatedValue`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MOscilloscope** (effect, 4): `detectorMinFrequency`, `detectorMaxFrequency`, `program`
- **MPhaser** (effect, 23): `dryWet`, `minFrequency`, `maxFrequency`, `rate`, `feedback`, `mode`, `phaseDifference`, `saturation`, `lFOOverride`, `shapeMode`, `invertFeedbackPolarity`, `synchronizationSynchronization`, `synchronizationLength`, `synchronizationType`, `synchronizationPhase`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MRatio** (effect, 13): `ratio`, `gain`, `volume`, `panorama`, `mode`, `modulatorsMod1AutomatedValue`, `modulatorsMod2AutomatedValue`, `param1`, `param2`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MRatioMB** (effect, 132): `globalsInput`, `globalsOutput`, `param3`, `param4`, `param5`, `globalsHigh`, `globalsMid`, `globalsLow`, `low1`, `low2`, `low3`, `low4`, `dryWet`, `inputGain`, `outputGain`, `levelCrossoverSlope`, `levelCrossoverValue`, `crossoverTransientResolution`, `crossoverSpectralResolution`, `bandGain1`, `bandGain2`, `bandGain3`, `bandGain4`, `bandGain5`, …
- **MRecorder** (effect, 14): `bPS`, `record`, `pause`, `muteWhenRecording`, `pauseWhenPlaybackDisabled`, `synchronizeAllInstances`, `postProcessingPostProcessing`, `postProcessingTrimThreshold`, `postProcessingFadeInOut`, `postProcessingNormalize`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MRingModulator** (effect, 19): `modulateOscillators`, `oscillator1Oscillator1`, `oscillator1Depth`, `oscillator1Frequency`, `oscillator1Phase`, `oscillator1SideChain`, `oscillator2Oscillator2`, `oscillator2Depth`, `oscillator2Frequency`, `oscillator2Phase`, `oscillator2SideChain`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MSaturator** (effect, 24): `gain`, `outputGain`, `dryWet`, `threshold`, `evenHarmonics`, `mode`, `enableClipping`, `harmonicsHarmonics`, `harmonicsGain`, `harmonics2nd`, `harmonics3rd`, `harmonics4th`, `harmonics5th`, `presetTriggerPrevious`, `presetTriggerNext`, `companderCompander`, `companderDryWet`, `companderOutput`, `companderThreshold`, `companderRatio`, `companderAttack`, `companderRelease`, `program`
- **MSpectralPan** (effect, 44): `param1`, `param2`, `param3`, `param4`, `param5`, `param6`, `param7`, `param8`, `param9`, `param10`, `param11`, `param12`, `globalsDryWet`, `globalsGain`, `spectralSettingsBufferSize`, `spectralSettingsResolution`, …
- **MStereoExpander** (effect, 14): `depth`, `highPassFrequency`, `lowPassFrequency`, `resonance`, `delay`, `delayDepth`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MStereoScope** (effect, 4): `mode`, `outputGain`, `program`
- **MTremolo** (effect, 17): `depth`, `rate`, `phaseDifference`, `lFOOverride`, `invertTremoloPhase`, `synchronizationSynchronization`, `synchronizationLength`, `synchronizationType`, `synchronizationPhase`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MTuner** (effect, 27): `baseFrequency`, `tunerMinFrequency`, `tunerMaxFrequency`, `tunerStabilization`, `mIDIOutputMIDIOutput`, `mIDIOutputThresholdOn`, `mIDIOutputRangeOff`, `presetTriggerPrevious`, `presetTriggerNext`, `tunerHighAccuracy`, `polyTunerNote1`, `polyTunerNote2`, `advancedThreshold`, `advancedNoteThreshold`, `mIDIOutputDetectedNote`, `mIDIOutputDetectedCents`, …
- **MUtility** (effect, 40): `basicVolume`, `basicGain`, `basicPanorama`, `basicPanoramaLaw`, `basicPanoramaLeft`, `basicPanoramaRight`, `basicVolumeLeft`, `basicVolumeRight`, `basicInvertLeftChannel`, `basicInvertRightChannel`, `basicSwapLeftAndRight`, `basicSilenceWhenPlaybackIsON`, …
- **MVibrato** (effect, 20): `depth`, `rate`, `phaseDifference`, `tremolo`, `tremoloPhase`, `lFOOverride`, `invertTremoloPhase`, `simulateRealisticShapes`, `synchronizationSynchronization`, `synchronizationLength`, `synchronizationType`, `synchronizationPhase`, `param1`, `param2`, `param3`, `param4`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MWaveFolder** (effect, 16): `drive`, `gainOut`, `dryWet`, `character`, `symmetry`, `nonLinearity`, `preHP`, `preLP`, `postLP`, `oversampling`, `automaticGainControl`, `dCBlocker`, `presetTriggerPrevious`, `presetTriggerNext`, `program`
- **MWaveShaper** (effect, 31): `dryWet`, `inputGain`, `outputGain`, `mode`, `automaticGainControl`, `asymmetric`, `dCBlocker`, `shapePoint1X`, `shapePoint1Y`, `shapePoint1Curvature`, `shapePoint1Smoothness`, `shapePoint2X`, …
- **neutone** (effect, 9): `p1`, `p2`, `p3`, `p4`, `wetGain`, `dryGain`, `outputGain`, `inputGain`
- **Raum** (effect, 19): `sync`, `predelay`, `param`, `param2`, `feedback`, `lowCut`, `highCut`, `mix`, `mode`, `diffusion`, `size`, `decay`, `density`, `modulation`, `damp`, `reverb`, `freeze`, `mixLock`
- **reacomp-standalone** (effect, 19): `thresh`, `ratio`, `attack`, `release`, `preComp`, `resvd`, `lowpass`, `hipass`, `signIn`, `audIn`, `dry`, `wet`, `previewF`, `rMSSize`, `knee`, `autoMkUp`, `autoRel`, `clsAttk`, `antiAls`
- **reacontrolmidi-standalone** (effect, 15): `bankMSB`, `bankLSB`, `program`, `volume`, `pan`, `pitchWheel`, `none`, `none2`, `channel`, `transpose`, `snapToScale`, `scaleRoot`, `scaleType`, `bankProgramEn`, `cCEnable`
- **readelay-standalone** (effect, 12): `wet`, `dry`, `p1Enabled`, `p1Length`, `p1Length2`, `p1Feedback`, `p1Lowpass`, `p1Hipass`, `p1Resolution`, `p1StereoWidth`, `p1Volume`, `p1Pan`
- **reaeq-standalone** (effect, 12): `p1Freq`, `p1Gain`, `p1q`, `p2Freq`, `p2Gain`, `p2q`, `p3Freq`, `p3Gain`, `p3q`, `p4Freq`, `p4Gain`, `p4q`
- **reafir_standalone** (effect, 7): `showAna`, `eQmode`, `gateFlr`, `compRati`, `outGain`, `analFlr`, `p0xcompat`
- **reagate-standalone** (effect, 19): `thresh`, `attack`, `release`, `preOpen`, `hold`, `lowpass`, `hipass`, `signIn`, `audIn`, `dry`, `wet`, `noise`, `hystrsis`, `previewF`, `rMSSize`, `usemidi`, `midiNote`, `midiChan`, `invrtWet`
- **reajs** (effect, 64): `parm1`, `parm2`, `parm3`, `parm4`, `parm5`, `parm6`, `parm7`, `parm8`, `parm9`, `parm10`, `parm11`, `parm12`, …
- **Reaktor 6 FX** (effect, 1016): `reaktor`, `reaktor2`, `reaktor3`, `reaktor4`, `reaktor5`, `reaktor6`, `reaktor7`, `reaktor8`, `reaktor9`, `reaktor10`, `reaktor11`, `reaktor12`, …
- **reastream-standalone** (effect, 1): `resv`
- **reaxcomp-standalone** (effect, 48): `p1Freq`, `p1Gain`, `p1Thresh`, `p1Ratio`, `p1Knee`, `p1Attack`, `p1Releas`, `p1rms`, `p1MakeUp`, `p1AutoRe`, `p1FeedBk`, `p1Active`, `p2Freq`, `p2Gain`, `p2Thresh`, `p2Ratio`, `p2FeedBk`, `p3Freq`, `p3Gain`, `p3Thresh`, `p3Ratio`, `p3FeedBk`, `p4Freq`, `p4Gain`, …
- **Replika** (effect, 20): `timeMode`, `delayTime`, `mix`, `feedback`, `stereoMode`, `param`, `in`, `out`, `mode`, `saturation`, `loCut`, `hiCut`, `modulation`, `param2`, `param3`, `param4`, `param5`, `param6`, `param7`
- **Serum 2 FX** (effect, 541): `mainVol`, `mainTuning`, `amp`, `portaTime`, `portaCurve`, `bendUp`, `bendDown`, `pitchBend`, `modWheel`, `monoToggle`, `legato`, `portaAlways`, `aLevel`, `aRatio`, `bLevel`, `bRatio`, `cLevel`, `cRatio`, `noiseLevel`, `subLevel`, `filter1Level`, `filter1Freq`, `filter1Drive`, `filter1Wet`, …
- **SerumFX** (effect, 315): `masterVol`, `aVol`, `aPan`, `aOctave`, `aSemi`, `aFine`, `aUnison`, `aUniDet`, `aUniBlend`, `aWarp`, `aCoarsePit`, `aWTPos`, `noiseLevel`, `subOscLevel`, `filCutoff`, `filReso`, `filMix`, `portTime`, `verbWet`, `verbSize`, `decay`, `distWet`, `distFreq`, `flgWet`, …
- **SerumFX_x64** (effect, 315): `masterVol`, `aVol`, `aPan`, `aOctave`, `aSemi`, `aFine`, `aUnison`, `aUniDet`, `aUniBlend`, `aWarp`, `aCoarsePit`, `aWTPos`, `noiseLevel`, `subOscLevel`, `filCutoff`, `filReso`, `filMix`, `portTime`, `verbWet`, `verbSize`, `decay`, `distWet`, `distFreq`, `flgWet`, …
- **Supercharger** (effect, 8): `inputTrim`, `sidechain`, `compress`, `punch`, `dirt`, `mix`, `output`
- **ValhallaFreqEcho_x64** (effect, 8): `wetDry`, `shift`, `delay`, `sync`, `feedback`, `lowCut`, `highCut`, `stereo`
- **ValhallaSupermassive_x64** (effect, 18): `mix`, `delaySync`, `delayNote`, `delayMs`, `delayWarp`, `clear`, `feedback`, `density`, `width`, `lowCut`, `highCut`, `modRate`, `modDepth`, `mode`, `reserved1`, `reserved2`, `reserved3`, `reserved4`
- **Vinyl** (effect, 17): `globalBypass`, `inputGain`, `outputGain`, `mechNoise`, `wear`, `elecNoise`, `dustGain`, `dustAmount`, `scratchGain`, `scratchAmount`, `warpDepth`, `warpModel`, `mono`, `year`, `rPM`, `spinDown`, `loFi`
- **Alev Lenz - 3** (synth, 7): `expression`, `dynamics`, `reverb`, `globalGain`, `globalPan`, `globalTune`
- **Alev Lenz - 3 (64 Bit)** (synth, 6): `expression`, `dynamics`, `reverb`, `globalGain`, `globalPan`, `globalTune`
- **BBC Symphony Orchestra** (synth, 46): `expression`, `dynamics`, `reverb`, `release`, `tightness`, `vibrato`, `simpleMix`, `stereoPan`, `direction`, `globalGain`, `globalPan`, `globalTune`, `micFullMixReal`, `micMix1Piano`, `micFullMixJJ`, `micMix2Piano`, `micOutriggers`, …
- **BBC Symphony Orchestra (64 Bit)** (synth, 36): `expression`, `dynamics`, `reverb`, `release`, `tightness`, `vibrato`, `simpleMix`, `stereoPan`, `direction`, `globalGain`, `globalPan`, `globalTune`, `micFullMixReal`, `micFullMixJJ`, `micOutriggers`, …
- **DecentSampler** (synth, 33): `param`, `param2`, `param3`, `param4`, `param5`, `param6`, `param7`, `param8`, `param9`, `param10`, `param11`, `param12`, …
- **Helm** (synth, 141): `ampAttack`, `ampDecay`, `ampRelease`, `ampSustain`, `arpFrequency`, `arpGate`, `arpOctaves`, `arpOn`, `arpPattern`, `arpSync`, `arpTempo`, `beatsPerMinute`, `cutoff`, `delayDryWet`, `delayFeedback`, `delayFrequency`, `distortionDrive`, `distortionMix`, `filDecay`, `filterDrive`, `modDecay`, `monoLfo1Frequency`, `monoLfo2Frequency`, `oscFeedbackAmount`, …
- **helm** (synth, 139): `ampAttack`, `ampDecay`, `ampRelease`, `ampSustain`, `arpFrequency`, `arpGate`, `arpOctaves`, `arpOn`, `arpPattern`, `arpSync`, `arpTempo`, `beatsPerMinute`, `cutoff`, `delayDryWet`, `delayFeedback`, `delayFrequency`, `distortionDrive`, `distortionMix`, `filDecay`, `filterDrive`, `modDecay`, `monoLfo1Frequency`, `monoLfo2Frequency`, `oscFeedbackAmount`, …
- **helm64** (synth, 139): `ampAttack`, `ampDecay`, `ampRelease`, `ampSustain`, `arpFrequency`, `arpGate`, `arpOctaves`, `arpOn`, `arpPattern`, `arpSync`, `arpTempo`, `beatsPerMinute`, `cutoff`, `delayDryWet`, `delayFeedback`, `delayFrequency`, `distortionDrive`, `distortionMix`, `filDecay`, `filterDrive`, `modDecay`, `monoLfo1Frequency`, `monoLfo2Frequency`, `oscFeedbackAmount`, …
- **Iota Mini** (synth, 94): `gain`, `pan`, `glideTime`, `filterCutoffFrequency`, `lFORate`, `lFODepth`, `distortionEnable`, `distortionDrive`, `distortionGain`, `distortionMix`, `delayEnable`, `delayTime`, `delayFeedback`, `delayMix`, `chorusFrequency`, `chorusMix`, `reverbSize`, `reverbMix`, `group1Gain`, `group1Decay`, `group2Gain`, `group2Decay`, `group3Gain`, `group3Decay`, …
- **Komplete Kontrol** (synth, 1195): `nIKB01`, `scaleOnOff`, `scaleRootNote`, `scaleType`, `scaleKeyMode`, `param`, `chordMode`, `chordType`, `scaleBank`, `chordPosition`, `param2`, `param3`, …
- **Kontakt** (synth, 528): `p000`, `p001`, `p002`, `p003`, `p004`, `p005`, `p006`, `p007`, `p008`, `p009`, `p010`, `p011`, …
- **Kontakt 7** (synth, 2065): `p000`, `p001`, `p002`, `p003`, `p004`, `p005`, `p006`, `p007`, `p008`, `p009`, `p010`, `p011`, …
- **Kontakt 8** (synth, 2065): `p000`, `p001`, `p002`, `p003`, `p004`, `p005`, `p006`, `p007`, `p008`, `p009`, `p010`, `p011`, …
- **LABS** (synth, 49): `expression`, `dynamics`, `reverb`, `release`, `tightness`, `vibrato`, `simpleMix`, `stereoPan`, `aDSRAttack`, `aDSRDecay`, `aDSRSustain`, `aDSRRelease`, `globalGain`, `timeMachine`, …
- **LABS (64 Bit)** (synth, 48): `expression`, `dynamics`, `reverb`, `release`, `tightness`, `vibrato`, `simpleMix`, `stereoPan`, `aDSRAttack`, `aDSRDecay`, `aDSRSustain`, `aDSRRelease`, `globalGain`, `timeMachine`, …
- **Maschine 2** (synth, 144): `p0na`, `p1na`, `p2na`, `p3na`, `p4na`, `p5na`, `p6na`, `p7na`, `p8na`, `p9na`, `p10NA`, `p11NA`, …
- **Massive** (synth, 149): `mACRO1`, `mACRO2`, `mACRO3`, `mACRO4`, `mACRO5`, `mACRO6`, `mACRO7`, `mACRO8`, `oSC1PITCH`, `oSC1POSITION`, `oSC1PARAM2`, `oSC1AMP`, `oSC1FLTROUTING`, `oSC2FLTROUTING`, `oSC3FLTROUTING`, `nOISEFLTRROUTING`, `fEEDBACKAMP`, `fEEDBACKFLTROUTING`, `fILTER1CUTPRM1`, `fILTER2CUTPRM1`, `mASTERFX1DRYWET`, `mASTERFX2DRYWET`, `fILTER1OUTGAIN`, `fILTER2OUTGAIN`, …
- **MNDALA 2** (synth, 4): `x`, `z`, `y`
- **Originals - Intimate Strings** (synth, 12): `expression`, `dynamics`, `reverb`, `release`, `tightness`, `globalGain`, `globalPan`, `globalTune`, `micClose`, `micTree`, `micVintage`
- **Originals - Intimate Strings (64 Bit)** (synth, 11): `expression`, `dynamics`, `reverb`, `release`, `tightness`, `globalGain`, `globalPan`, `globalTune`, `micClose`, `micTree`, `micVintage`
- **Reaktor 6** (synth, 1016): `reaktor`, `reaktor2`, `reaktor3`, `reaktor4`, `reaktor5`, `reaktor6`, `reaktor7`, `reaktor8`, `reaktor9`, `reaktor10`, `reaktor11`, `reaktor12`, …
- **Serum** (synth, 317): `masterVol`, `aVol`, `aPan`, `aOctave`, `aSemi`, `aFine`, `aUnison`, `aUniDet`, `aUniBlend`, `aWarp`, `aCoarsePit`, `aWTPos`, `noiseLevel`, `subOscLevel`, `filCutoff`, `filReso`, `filMix`, `portTime`, `verbWet`, `verbSize`, `decay`, `distWet`, `distFreq`, `flgWet`, …
- **Serum 2** (synth, 541): `mainVol`, `mainTuning`, `amp`, `portaTime`, `portaCurve`, `bendUp`, `bendDown`, `pitchBend`, `modWheel`, `monoToggle`, `legato`, `portaAlways`, `aLevel`, `aRatio`, `bLevel`, `bRatio`, `cLevel`, `cRatio`, `noiseLevel`, `subLevel`, `filter1Level`, `filter1Freq`, `filter1Drive`, `filter1Wet`, …
- **Serum_x64** (synth, 316): `masterVol`, `aVol`, `aPan`, `aOctave`, `aSemi`, `aFine`, `aUnison`, `aUniDet`, `aUniBlend`, `aWarp`, `aCoarsePit`, `aWTPos`, `noiseLevel`, `subOscLevel`, `filCutoff`, `filReso`, `filMix`, `portTime`, `verbWet`, `verbSize`, `decay`, `distWet`, `distFreq`, `flgWet`, …
- **Splice INSTRUMENT** (synth, 577): `param`, `globalGain`, `globalPan`, `globalTune`, `param2`, `param3`, `param4`, `param5`, `param6`, `param7`, `param8`, `param9`, …

## Skipped during scan

| Reason | File |
| --- | --- |
| no plugin in this file | `C:\Program Files\Common Files\VST3\Helm\helm.vst3` |
| crashed while scanning (exit code 0) | `C:\Program Files\VSTPlugins\BIAS_AMP2_x64.dll` |
| crashed while scanning (exit code 0) | `C:\Program Files\VSTPlugins\Stereo\MSpectralPan.dll` |

`MSpectralPan` still loaded as VST3. `Helm\helm.vst3` is a folder helper; `Helm` itself scanned from another file. `BIAS_AMP2_x64.dll` did not load.

## Tools / not for music racks

Usually skip in sketches: `MAnalyzer`, `MLoudnessAnalyzer`, `MOscilloscope`, `MStereoScope`, `MTuner`, `MMetronome`, `MNotepad`, `MRecorder`, `MRatio`, `MRatioMB`, `MFreeformPhase`, `MChannelMatrix`, `MCCGenerator`, `MNoiseGenerator`, `MOscillator`, `Splice Sounds Listener`, `Splice Bridge`, `Splice Sounds`, `Dubler Midi Capture`, `Klimper Main`, `Klimper Track`, `reacontrolmidi-standalone`, `reastream-standalone`, `Komplete Kontrol`, `Maschine 2`.
