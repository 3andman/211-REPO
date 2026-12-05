// quiz questions and the record at the end of each path
const quizMoods = {
    // relax
    "unwind": {
        "label": "Relax",
        "question": "What would help you relax?",
        "choices": {
            "warm-vocals": {
                "label": "Soft singing",
                "question": "Bright or mellow?",
                "choices": [
                    {
                        "label": "Bright and breezy",
                        "album": "christopher-cross",
                        "title": "Christopher Cross",
                        "artist": "Christopher Cross",
                        "note": "Christopher Cross’s self-titled 1979 debut blends soft rock and polished pop with layered harmonies and studio arrangements. “Ride Like the Wind” gives the record a brisk opening stretch, while “Sailing” captures its quieter side with an unhurried melody and spacious arrangement.",
                        "cover": "assets/covers/christopher-cross.jpg"
                    },
                    {
                        "label": "Mellow and soulful",
                        "album": "love-deluxe",
                        "title": "Love Deluxe",
                        "artist": "Sade",
                        "note": "Sade’s fourth album, released in 1992, brings soul, jazz and R&B into a spare, bass-driven sound. “No Ordinary Love” and “Cherish the Day” explore the weight of devotion, while “Like a Tattoo” turns to memory and regret.",
                        "cover": "assets/covers/love-deluxe.jpg"
                    }
                ]
            },
            "instrumental-escape": {
                "label": "Instrumental guitar",
                "question": "What vibe?",
                "choices": [
                    {
                        "label": "Easy breezy",
                        "album": "seychelles",
                        "title": "Seychelles",
                        "artist": "Masayoshi Takanaka",
                        "note": "Masayoshi Takanaka’s 1976 solo debut brings melodic electric guitar, jazz-fusion arrangements and Latin rhythms together. “Oh! Tengo Suerte” sets an upbeat tone, while gentler pieces let the guitar lines and percussion carry the mood.",
                        "cover": "assets/covers/seychelles.jpg"
                    },
                    {
                        "label": "Warm and sunny",
                        "album": "brasilian-skies",
                        "title": "Brasilian Skies",
                        "artist": "Masayoshi Takanaka",
                        "note": "On this 1978 album, Masayoshi Takanaka mixes electric jazz fusion with samba and other Brazilian rhythms. The guitar moves between breezy melodies and tight funk playing, and “Star Wars Samba” is the clearest example of the record’s playful approach.",
                        "cover": "assets/covers/brasilian-skies.jpg"
                    }
                ]
            },
            "settle-in": {
                "label": "Melodic rock",
                "question": "What pace are you in the mood for?",
                "choices": [
                    {
                        "label": "A slow build",
                        "album": "year-of-the-cat",
                        "title": "Year of the Cat",
                        "artist": "Al Stewart",
                        "note": "Produced by Alan Parsons, Al Stewart’s 1976 album pairs detailed, story-driven lyrics with acoustic guitar, piano and full-band arrangements. The title track follows a chance encounter and gradually expands into an instrumental passage led by guitar and saxophone.",
                        "cover": "assets/covers/year-of-the-cat.jpg"
                    },
                    {
                        "label": "Quick and lively",
                        "album": "communique",
                        "title": "Communiqué",
                        "artist": "Dire Straits",
                        "note": "Dire Straits’ second album, released in 1979, builds on the bluesy guitar playing and understated storytelling of their debut. “Once Upon a Time in the West” takes a slow, roomy approach, while “Lady Writer” brings a quicker rhythm and some of Mark Knopfler’s most nimble playing on the record.",
                        "cover": "assets/covers/communique.jpg"
                    }
                ]
            }
        }
    },
    // move around
    "move": {
        "label": "Move around",
        "question": "What do you want to move to?",
        "choices": {
            "dance-floor": {
                "label": "Dance pop",
                "question": "Disco or funk?",
                "choices": [
                    {
                        "label": "Classic disco",
                        "album": "voulez-vous",
                        "title": "Voulez-Vous",
                        "artist": "ABBA",
                        "note": "ABBA’s 1979 album leans into disco, putting its layered harmonies over firm bass lines and dance-floor rhythms. The title track and “Does Your Mother Know” provide the energy, with “I Have a Dream” and “Chiquitita” giving the album a gentler side.",
                        "cover": "assets/covers/voulez-vous.jpg"
                    },
                    {
                        "label": "Funky pop",
                        "album": "bad",
                        "title": "Bad",
                        "artist": "Michael Jackson",
                        "note": "Released in 1987, Bad was Michael Jackson’s final studio album with producer Quincy Jones. Its drum machines, sharp vocal accents and funk rhythms power songs like the title track and “Smooth Criminal,” while “Man in the Mirror” builds toward a gospel chorus.",
                        "cover": "assets/covers/bad.jpg"
                    }
                ]
            },
            "steady-groove": {
                "label": "Straight groove",
                "question": "What kind of groove?",
                "choices": [
                    {
                        "label": "Funky bass and drums",
                        "album": "the-dude",
                        "title": "The Dude",
                        "artist": "Quincy Jones",
                        "note": "Quincy Jones’s 1981 album brings together funk, jazz, pop and R&B. “Ai No Corrida” and the title track draw on the energy of a full studio band, while James Ingram leads the ballads “Just Once” and “One Hundred Ways.”",
                        "cover": "assets/covers/the-dude.jpg"
                    },
                    {
                        "label": "Electronic beats",
                        "album": "random-access-memories",
                        "title": "Random Access Memories",
                        "artist": "Daft Punk",
                        "note": "Daft Punk’s 2013 album draws on disco, funk and studio pop, recording live players alongside electronics. Nile Rodgers’s guitar helps drive “Get Lucky,” while “Giorgio by Moroder” grows from a spoken account of electronic music into a full-band arrangement.",
                        "cover": "assets/covers/random-access-memories.jpg"
                    },
                    {
                        "label": "Soulful harmonies",
                        "album": "all-n-all",
                        "title": "All ’N All",
                        "artist": "Earth, Wind & Fire",
                        "note": "Earth, Wind & Fire’s 1977 album combines funk and soul with jazz, orchestral arrangements and Brazilian influences. “Serpentine Fire” opens with a driving rhythm, and “Fantasy” lifts that groove into a soaring chorus built around the group’s layered voices.",
                        "cover": "assets/covers/all-n-all.jpg"
                    }
                ]
            },
            "hip-hop": {
                "label": "Hip-hop",
                "question": "Which sound do you like?",
                "choices": [
                    {
                        "label": "Soul samples",
                        "album": "the-college-dropout",
                        "title": "The College Dropout",
                        "artist": "Kanye West",
                        "note": "Kanye West’s 2004 debut uses pitch-shifted soul samples, gospel voices and skits to tell stories about family, faith, work and education. “Through the Wire” and “Jesus Walks” show how the album moves between personal setbacks and broader questions about what success is supposed to look like.",
                        "cover": "assets/covers/the-college-dropout.jpg"
                    },
                    {
                        "label": "Just bumps",
                        "album": "graduation",
                        "title": "Graduation",
                        "artist": "Kanye West",
                        "note": "On his third album, released in 2007, Kanye West moves toward big synths, electronic samples and choruses built for large crowds. “Stronger” samples Daft Punk, while “Good Life” and “Can’t Tell Me Nothing” explore the confidence and pressure that come with success.",
                        "cover": "assets/covers/graduation.jpg"
                    }
                ]
            }
        }
    },
    // listen to the lyrics
    "feel": {
        "label": "Listen to the lyrics",
        "question": "What should the songs be about?",
        "choices": {
            "people-stories": {
                "label": "Stories about people",
                "question": "Piano or guitar?",
                "choices": [
                    {
                        "label": "Piano",
                        "album": "the-stranger",
                        "title": "The Stranger",
                        "artist": "Billy Joel",
                        "note": "Billy Joel’s 1977 album, produced by Phil Ramone, pairs piano-driven pop and rock with songs about relationships and everyday lives. “Movin’ Out” sketches people trying to get ahead, while “Scenes from an Italian Restaurant” follows a relationship across several musical sections.",
                        "cover": "assets/covers/the-stranger.jpg"
                    },
                    {
                        "label": "Guitar",
                        "album": "cant-buy-a-thrill",
                        "title": "Can’t Buy a Thrill",
                        "artist": "Steely Dan",
                        "note": "Steely Dan’s 1972 debut introduces Donald Fagen and Walter Becker’s dry storytelling through a mix of rock, jazz and pop. “Do It Again” rides a Latin-influenced groove, “Dirty Work” takes a softer turn, and “Reelin’ in the Years” opens up around its guitar leads.",
                        "cover": "assets/covers/cant-buy-a-thrill.jpeg"
                    }
                ]
            },
            "looking-inward": {
                "label": "Growing up",
                "question": "Which story sounds closer to you?",
                "choices": [
                    {
                        "label": "Going back home",
                        "album": "2014-forest-hills-drive",
                        "title": "2014 Forest Hills Drive",
                        "artist": "J. Cole",
                        "note": "J. Cole’s 2014 album takes its name from his childhood address in Fayetteville, North Carolina. The songs trace his path from growing up there to finding fame, weighing ambition and recognition against home, family and the people he grew up with.",
                        "cover": "assets/covers/2014-forest-hills-drive.jpg"
                    },
                    {
                        "label": "Finding yourself",
                        "album": "flower-boy",
                        "title": "Flower Boy",
                        "artist": "Tyler, the Creator",
                        "note": "Tyler, the Creator’s 2017 album mixes rap with warm keys, bass and layered singing. “See You Again” imagines an ideal connection, while “Boredom” and “911 / Mr. Lonely” explore isolation and the gap between being surrounded by people and feeling understood.",
                        "cover": "assets/covers/flower-boy.jpg"
                    }
                ]
            },
            "bittersweet": {
                "label": "Complicated relationships",
                "question": "What kind of relationship song?",
                "choices": [
                    {
                        "label": "Breakup singalong",
                        "album": "rumours",
                        "title": "Rumours",
                        "artist": "Fleetwood Mac",
                        "note": "Fleetwood Mac’s 1977 album turns tensions within the band into sharply written pop and rock songs. “Dreams” and “Go Your Own Way” give different perspectives on a relationship ending, and the close vocal harmonies tie those contrasting points of view together.",
                        "cover": "assets/covers/rumours.jpg"
                    },
                    {
                        "label": "Quiet obsession",
                        "album": "synchronicity",
                        "title": "Synchronicity",
                        "artist": "The Police",
                        "note": "The Police’s fifth and final studio album, released in 1983, combines taut rock rhythms with the space and texture of new wave. “Every Breath You Take” uses a restrained arrangement for a song about obsession, while “Synchronicity II” pushes toward a more restless, guitar-driven sound.",
                        "cover": "assets/covers/synchronicity.jpg"
                    }
                ]
            }
        }
    },
    // get lost in the music
    "sound": {
        "label": "Get lost in the music",
        "question": "What do you want to listen for?",
        "choices": {
            "layers": {
                "label": "Layers of instruments",
                "question": "Which sound stands out?",
                "choices": [
                    {
                        "label": "Jazz instruments",
                        "album": "aja",
                        "title": "Aja",
                        "artist": "Steely Dan",
                        "note": "Released in 1977, Aja brings jazz harmony and improvisation into Steely Dan’s tightly arranged studio sound. The title track gives its players room to stretch out, while “Peg” and “Deacon Blues” frame the duo’s detailed writing in more compact songs.",
                        "cover": "assets/covers/aja.jpg"
                    },
                    {
                        "label": "Synths",
                        "album": "songs-from-the-big-chair",
                        "title": "Songs from the Big Chair",
                        "artist": "Tears for Fears",
                        "note": "Tears for Fears’ second album, released in 1985, expands their synth-pop sound with guitar, layered keyboards and larger arrangements. “Shout” and “Everybody Wants to Rule the World” show its scale, while “I Believe” makes space for a quieter jazz-influenced performance.",
                        "cover": "assets/covers/songs-from-the-big-chair.jpg"
                    },
                    {
                        "label": "Funky keys",
                        "album": "travelling-without-moving",
                        "title": "Travelling Without Moving",
                        "artist": "Jamiroquai",
                        "note": "Jamiroquai’s 1996 album blends acid jazz, funk and disco, built around active bass lines, keyboards and Jay Kay’s vocals. “Virtual Insanity” opens with piano and a tight groove, and “Cosmic Girl” pushes the record further toward the dance floor.",
                        "cover": "assets/covers/travelling-without-moving.jpg"
                    }
                ]
            },
            "album-journey": {
                "label": "An album that flows together",
                "question": "What sound draws you in?",
                "choices": [
                    {
                        "label": "Synths and sound effects",
                        "album": "dark-side-of-the-moon",
                        "title": "The Dark Side of the Moon",
                        "artist": "Pink Floyd",
                        "note": "Pink Floyd’s 1973 album links its tracks through sound effects, spoken voices and instrumental transitions. Songs such as “Time,” “Money” and “Brain Damage” explore pressures of everyday life, with the recurring heartbeat framing the album as one continuous piece.",
                        "cover": "assets/covers/dark-side-of-the-moon.jpg"
                    },
                    {
                        "label": "Slow, spacious guitar",
                        "album": "wish-you-were-here",
                        "title": "Wish You Were Here",
                        "artist": "Pink Floyd",
                        "note": "Pink Floyd’s 1975 album looks at absence and the commercial pressures of the music business. The two halves of “Shine On You Crazy Diamond” bookend the record with a tribute to former bandmate Syd Barrett, while “Welcome to the Machine” and “Have a Cigar” take aim at the industry.",
                        "cover": "assets/covers/wish-you-were-here.jpg"
                    }
                ]
            },
            "dramatic": {
                "label": "Big, powerful sounds",
                "question": "What kind of loud?",
                "choices": [
                    {
                        "label": "A big guitar riff",
                        "album": "brothers-in-arms",
                        "title": "Brothers in Arms",
                        "artist": "Dire Straits",
                        "note": "Dire Straits’ 1985 album ranges from direct, radio-ready rock to slower songs built around Mark Knopfler’s guitar. “Money for Nothing” centers on a heavy riff and a satire of MTV-era fame, while the title track reflects on war in a much quieter register.",
                        "cover": "assets/covers/brothers-in-arms.jpg"
                    },
                    {
                        "label": "Wild and heavy",
                        "album": "in-the-court-of-the-crimson-king",
                        "title": "In the Court of the Crimson King",
                        "artist": "King Crimson",
                        "note": "King Crimson’s 1969 debut moves between hard rock, jazz improvisation and quieter passages. “21st Century Schizoid Man” opens with distorted vocals and a fierce ensemble performance, while the title track uses the Mellotron to create a more stately, orchestral sound.",
                        "cover": "assets/covers/in-the-court-of-the-crimson-king.jpg"
                    }
                ]
            }
        }
    }
};
