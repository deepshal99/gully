# Third-party assets

Everything in the game is either made for it or comes from the sources below. The ground, the shaders and the interface are original and are rebuilt from the scripts in [Art](Art). Keep this file with any build you hand out.

## The kids

Body, face, hair and clothes are adapted from open characters by [Blender Studio](https://studio.blender.org/characters/), under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). [parts.py](Art/parts.py) takes the pieces out and [kid.py](Art/kid.py) changes them: new proportions, our skeleton, football kit, new colours, and face shapes of our own.

| Character | Used for |
| --- | --- |
| [Rain](https://studio.blender.org/characters/rain/) | Body, face, eyes, skin, ponytail |
| [Snow](https://studio.blender.org/characters/snow/) | Shirt, the top of the fade haircut |
| [Jay](https://studio.blender.org/characters/jay/), from Sprite Fright | Shorts, bowl cut |
| [Rex](https://studio.blender.org/characters/rex/), from Sprite Fright | Shoes, swept hair |
| [Ellie](https://studio.blender.org/characters/ellie/), from Sprite Fright | Loose mop of hair |

**The credit is a condition of the licence.** The game shows it at the foot of Settings. Repeat it in store pages:

> Characters adapted from Rain, Snow, Ellie, Rex and Jay (CC) Blender Foundation | studio.blender.org. CC BY 4.0.

## Sky and surfaces

Scans and sky from [Poly Haven](https://polyhaven.com), CC0 1.0. [surfaces.py](Art/surfaces.py) packs each scan into a colour or tone picture and a surface picture (slope, roughness, height), and cuts the sky to its upper half in full range.

| Scan | Used for |
| --- | --- |
| [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) | Sky, all sky light and reflections |
| [Dirt Floor](https://polyhaven.com/a/dirt_floor), [Red Laterite Soil Stones](https://polyhaven.com/a/red_laterite_soil_stones) | The ground |
| [Painted Plaster Wall](https://polyhaven.com/a/painted_plaster_wall) | The compound wall |
| [White Rough Plaster](https://polyhaven.com/a/white_rough_plaster) | Buildings, steps, clay |
| [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) | Trees |
| [Weathered Planks](https://polyhaven.com/a/weathered_planks) | Wood |
| [Blue Metal Plate](https://polyhaven.com/a/blue_metal_plate) | Painted and bare metal |
| [Rough Linen](https://polyhaven.com/a/rough_linen), [Cotton Jersey](https://polyhaven.com/a/cotton_jersey), [Leather White](https://polyhaven.com/a/leather_white) | Weave and grain of the kids' clothes, shoes and the ball |

## Movement clips

The kid's own skeleton is posed from these clips by [anim.py](Art/anim.py), which matches bones, shortens the stride for a child's legs and removes forward travel.

| Source | Used for | Terms |
| --- | --- | --- |
| Quaternius, [Universal Animation Library](https://quaternius.itch.io/universal-animation-library) and [Library 2](https://quaternius.itch.io/universal-animation-library-2) | Idle, walk, jog, sprint, jump, slide, sit, hit, shoulder charge, fall and get up | CC0 1.0 |
| [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) at `342da14956893dab0d2a4687588c2ce09f423e01` | Cheers, clap, wave and other gestures, overhead kick | CC0 1.0 |
| CMU Graphics Lab Motion Capture Database, subject 11 trial 01 (kick) and subject 10 trial 03 (pass), from the BVH conversion at [una-dinosauria/cmu-mocap](https://github.com/una-dinosauria/cmu-mocap) | Shot and pass | Free to use, including commercially. Do not resell the raw data |

The Siu, knee slide, zen and bhangra emotes were posed by hand for this game in [emotes.py](Art/emotes.py). The backflip emote reuses the overhead kick clip.

The motion data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.

## Sounds

Two kinds. Most sounds are cut by [sound.py](Art/sound.py) from takes made with OpenAI's Sound tool. The rest are real recordings, cut by [audio.py](Art/audio.py). Each script names the source behind every clip.

**Made with OpenAI Sound**, through Codex, in December 2026. Kicks, passes, touches, traps, bounces, posts, walls, steps, scuffs, falls, powers, new power, whistles, goal cheers, menu, paint, plank, the air into and out of a wall, the losing phrase, and the birds, bells, scooter, leaves and children in the background.

- The takes and the words that asked for them are in [Art/src/sound](Art/src/sound) and its `takes.json`. No prompt named a person, an artist or an existing song.
- OpenAI's [Terms of Use](https://openai.com/policies/row-terms-of-use/) say the user owns the output. Read in December 2026, they had no separate clause about selling a game with Sound clips in it. [Voice output](https://openai.com/policies/service-terms/) is limited to non-commercial use, which reads as being about spoken conversations. Check both again before the game is sold.
- Every clip carries an inaudible [SynthID](https://deploymentsafety.openai.com/sound) watermark that marks it as AI-made. Say so where a store or a platform asks.

**From the [Sonniss GDC Game Audio Bundles](https://sonniss.com/gameaudiogdc)**, 2016 to 2019, under the [GDC Game Audio Bundle licence](https://sonniss.com/gdc-bundle-license).

| Recording | Used for |
| --- | --- |
| Stuart Duffield, Soccer SFX: `Ball_Net_01` | Net |
| SoundBits: `Body_Drag_on_FarmLane_02_06` | Slides |
| Soundholder: `swipes_and_whooshes_tshirt` | A leg swinging at nothing |
| DsoundE: `Group_kids_uhh_ahh` | Groans |
| Soundreorganized: `Keeway_Ext_PassBy_2` | The moped in the lane |
| GriffinSound: `AMB_EXT_ApartmentCourtyard_ChildrenPlaying` | Neighbourhood |

`audio.py` can still make the older kicks, steps, whistles and cheers from the other Sonniss recordings it names. They are no longer in the game, but they are in this repository's history.

What that licence means here:

- The game may use these sounds, free or paid, with no credit required.
- **The clips may not be handed out as sounds, even after editing.** This repository holds them, so keep it private. Before making it public, remove Net, Slide, Swish, Aww, Passing1 and Ambience from `Assets/GullyFC/Art/Audio`, and the whole folder from its history.
- They may not be fed to AI tools.

**From Freesound, all CC0 1.0.**

| Recording | Used for |
| --- | --- |
| [Dhol outside](https://freesound.org/s/172446/) | Goals, wins and the bhangra emote |
| [yay](https://freesound.org/s/563845/) | Under two of the goal cheers |
| [Wood block](https://freesound.org/s/882366/), [UI click wooden](https://freesound.org/s/878238/) | Countdown, refusal |
| [North India countryside birds](https://freesound.org/s/690626/) | Neighbourhood |

## Music

By Kevin MacLeod, from [incompetech.com](https://incompetech.com/music/royalty-free/music.html), under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). [music.py](Art/music.py) cut each song to whole bars so that it loops, and levelled it.

| Song | Used for |
| --- | --- |
| "Vadodora" and "Vadodora Chill Mix" | Title, first match |
| "Jalandhar" | Second match |
| "Naraina" | Third match |

**The credit is a condition of the licence.** The game shows it at the foot of Settings. Repeat it in store pages and under any video that has the music in it:

> Music: "Vadodora" Kevin MacLeod (incompetech.com). Licensed under Creative Commons: By Attribution 4.0. http://creativecommons.org/licenses/by/4.0/

`Gali` was made with OpenAI Sound on the same terms as the sounds above, and [sound.py](Art/sound.py) cut it to 17 bars. It is a proposal and is not in the game yet.

## Voices

Every voice is synthetic. No real person was recorded or copied. The script in [lines.py](Art/lines.py) was written for this game.

| Model | Used for | Terms |
| --- | --- | --- |
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | The base voices, made younger with the [WORLD](https://github.com/mmorise/World) vocoder | Apache 2.0. WORLD is BSD |
| [Chatterbox Multilingual](https://github.com/resemble-ai/chatterbox) | Speaking the Hindi lines in those voices | MIT |

It ran on the Mac in separate steps, without the watermark its packaged version adds. Say that the voices are AI-made where a store or a platform asks. [voices.json](Art/voices.json) records which take was chosen for each clip, and [voices.py](Art/voices.py) trims and levels them. [siu.py](Art/siu.py) mixes the shout for the Siu emote from the same four voices. It imitates no real person.

## Type

Anek Latin and Anton from [google/fonts](https://github.com/google/fonts), SIL Open Font License 1.1. The game uses Anek Latin ExtraBold, a fixed weight cut from the variable font in [Art/fonts](Art/fonts), and the murals use the same font. Anton is on the shirts. The licences sit beside the fonts in [Assets/GullyFC/Art/Fonts](Assets/GullyFC/Art/Fonts).

Shop boards, the lane sign and the number plate are drawn by [boards.py](Art/boards.py) from [boards.html](Art/boards.html) with Rozha One, Baloo 2, Mukta, Modak, Khand and Yatra One, all from [Google Fonts](https://fonts.google.com) under the SIL Open Font License. Only the painted picture ships, not the fonts.

## Painted sheets

The source paintings in [Art/src](Art/src) (plaster, bark, leaves, shop signs, power icons, dust, and the twelve kids on the murals) were generated for this project with GPT Image, then tiled, cut out and packed by [textures.py](Art/textures.py).

## Retired

Courtyard 0.0.2 used the Quaternius casual rig and buildings, Kenney fences, Poly Haven soil and an OpenKCC input class. None of them are in this version. Their notices are in the `v0.0.2` tag.
