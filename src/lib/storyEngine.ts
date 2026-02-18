import type { Genre, CharacterTraits, StoryState, StoryChoice } from '../types/game';

interface StoryTemplate {
  title: string;
  content: string;
  sceneType: string;
  location: string;
  choices: StoryChoice[];
}

const NPCs = {
  fantasy: ['Eldrin the Wise', 'Lyra Shadowblade', 'Thorin Ironheart', 'Aria Moonwhisper'],
  'sci-fi': ['Commander Vex', 'Dr. Nova Chen', 'Captain Riker', 'AI Unit ZARA'],
  mystery: ['Detective Morrison', 'Lady Victoria', 'Professor Hayes', 'The Stranger'],
  horror: ['The Caretaker', 'Sarah the Medium', 'Dr. Blackwood', 'The Shadow'],
  romance: ['Alex Rivera', 'Morgan Blake', 'Taylor Quinn', 'Jordan Lee'],
  adventure: ['Captain Drake', 'Maya the Guide', 'Rex Thunder', 'Luna Swift']
};

const locations = {
  fantasy: ['Ancient Forest', 'Crystal Caverns', 'Sky Citadel', 'Dragon\'s Peak', 'Mystic Library'],
  'sci-fi': ['Space Station Alpha', 'Mars Colony', 'The Nebula', 'Cyberpunk City', 'Quantum Lab'],
  mystery: ['Victorian Manor', 'Rainy Streets', 'Library Archive', 'Secret Chamber', 'Old Theater'],
  horror: ['Abandoned Asylum', 'Haunted Mansion', 'Dark Woods', 'Foggy Cemetery', 'Silent Hospital'],
  romance: ['Coastal Cafe', 'City Rooftop', 'Art Gallery', 'Mountain Lodge', 'Garden Park'],
  adventure: ['Jungle Temple', 'Desert Ruins', 'Ocean Depths', 'Mountain Pass', 'Hidden Valley']
};

export class StoryEngine {
  private genre: Genre;
  private characterName: string;
  private characterTraits: CharacterTraits;
  private storyState: StoryState;
  private currentChapter: number;

  constructor(
    genre: Genre,
    characterName: string,
    characterTraits: CharacterTraits,
    storyState: StoryState = {},
    currentChapter: number = 1
  ) {
    this.genre = genre;
    this.characterName = characterName;
    this.characterTraits = characterTraits;
    this.storyState = storyState;
    this.currentChapter = currentChapter;
  }

  generateChapter(previousChoiceIndex?: number): StoryTemplate {
    if (this.currentChapter === 1) {
      return this.generateOpening();
    }

    const templates = this.getChapterTemplates();
    const template = templates[Math.floor(Math.random() * templates.length)];

    return this.populateTemplate(template, previousChoiceIndex);
  }

  private generateOpening(): StoryTemplate {
    const openings = {
      fantasy: {
        title: 'The Call to Adventure',
        content: `You are ${this.characterName}, a ${this.characterTraits.class || 'wanderer'} known for your ${this.characterTraits.personality?.join(' and ') || 'unique qualities'}.

The morning sun filters through the ancient trees of Eldergrove as you stand at the edge of the village. A mysterious letter arrived last night, sealed with a glowing rune. It speaks of an ancient evil awakening in the Crystal Caverns, and somehow, it mentions your name.

As you contemplate your next move, ${this.getRandomNPC()} approaches with urgent news. "The Council needs someone brave enough to investigate the disturbances. The fate of our realm may depend on it."`,
        sceneType: 'introduction',
        location: 'Eldergrove Village',
        choices: [
          {
            text: 'Accept the quest immediately and prepare for adventure',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 15 },
              storyFlags: { 'quest_accepted': true, 'hero_path': true }
            }
          },
          {
            text: 'Ask for more information before committing',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 5 },
              storyFlags: { 'quest_accepted': true, 'cautious_path': true }
            }
          },
          {
            text: 'Suggest gathering allies before venturing forth',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 10 },
              storyFlags: { 'quest_accepted': true, 'diplomatic_path': true }
            }
          }
        ]
      },
      'sci-fi': {
        title: 'Distress Signal',
        content: `Commander's log: You are ${this.characterName}, a ${this.characterTraits.class || 'space explorer'} stationed on the outer rim. Your ${this.characterTraits.personality?.join(' and ') || 'reliable'} nature has earned you respect across the galaxy.

Your ship's AI alerts you to an encrypted distress signal from the abandoned research station on Titan-7. The message is fragmented: "...containment breach... not what we thought... come quickly..."

${this.getRandomNPC()} appears on your comm screen. "This could be first contact, or it could be a trap. Whatever it is, we need someone with your skills to investigate."`,
        sceneType: 'introduction',
        location: 'Starship Bridge',
        choices: [
          {
            text: 'Plot a direct course to Titan-7',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 15 },
              storyFlags: { 'mission_accepted': true, 'direct_approach': true }
            }
          },
          {
            text: 'Scan for additional intel first',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 10 },
              storyFlags: { 'mission_accepted': true, 'intel_gathered': true }
            }
          },
          {
            text: 'Request backup before proceeding',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 5 },
              storyFlags: { 'mission_accepted': true, 'backup_requested': true }
            }
          }
        ]
      },
      mystery: {
        title: 'The Case Begins',
        content: `The rain hammers against the window as you, ${this.characterName}, sit in your office. Your reputation as a ${this.characterTraits.class || 'private investigator'} who is ${this.characterTraits.personality?.join(' and ') || 'thorough'} precedes you.

A knock at the door. ${this.getRandomNPC()} enters, drenched and desperate. "I need your help. My partner was found dead in the old Victorian Manor last night. The police ruled it an accident, but I know better. There are secrets in that house, and someone wanted them to stay buried."

A case file slides across your desk, along with a substantial advance payment.`,
        sceneType: 'introduction',
        location: 'Detective Office',
        choices: [
          {
            text: 'Take the case and visit the crime scene',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 20 },
              storyFlags: { 'case_accepted': true, 'direct_investigation': true }
            }
          },
          {
            text: 'Interview the client first for more details',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 15 },
              storyFlags: { 'case_accepted': true, 'thorough_approach': true }
            }
          },
          {
            text: 'Research the manor\'s history before proceeding',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 10 },
              storyFlags: { 'case_accepted': true, 'research_first': true }
            }
          }
        ]
      },
      horror: {
        title: 'The Invitation',
        content: `Thunder crashes as you, ${this.characterName}, a ${this.characterTraits.class || 'paranormal investigator'} known for being ${this.characterTraits.personality?.join(' and ') || 'fearless'}, stand before the gates of Ravencrest Asylum.

You received an anonymous invitation to investigate the abandoned building. They offered payment too large to refuse, but as you approach the entrance, an unsettling feeling washes over you.

${this.getRandomNPC()} emerges from the shadows. "You actually came. Good. I tried to investigate alone last week and... I saw things. Things that shouldn't exist. I need someone who won't think I'm crazy."`,
        sceneType: 'introduction',
        location: 'Abandoned Asylum Gates',
        choices: [
          {
            text: 'Enter the asylum immediately',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 10 },
              storyFlags: { 'investigation_started': true, 'brave_entry': true }
            }
          },
          {
            text: 'Gather information about what they saw',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 15 },
              storyFlags: { 'investigation_started': true, 'prepared_entry': true }
            }
          },
          {
            text: 'Set up protective measures first',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 5 },
              storyFlags: { 'investigation_started': true, 'cautious_entry': true }
            }
          }
        ]
      },
      romance: {
        title: 'A Chance Encounter',
        content: `The coffee shop is your sanctuary, ${this.characterName}. As a ${this.characterTraits.class || 'artist'} who is ${this.characterTraits.personality?.join(' and ') || 'creative'}, you come here every morning to find inspiration.

Today is different. As you reach for your usual table, you accidentally collide with someone. Coffee spills, apologies fly, and when you look up, you meet the eyes of ${this.getRandomNPC()}.

"I'm so sorry!" they say, helping you gather your things. "Let me buy you another coffee. Actually, maybe we could... talk? You look like someone with interesting stories."`,
        sceneType: 'introduction',
        location: 'Coastal Cafe',
        choices: [
          {
            text: 'Accept enthusiastically and suggest sitting together',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 20 },
              storyFlags: { 'romance_started': true, 'bold_approach': true }
            }
          },
          {
            text: 'Accept politely but remain reserved',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 10 },
              storyFlags: { 'romance_started': true, 'reserved_approach': true }
            }
          },
          {
            text: 'Decline but offer to exchange contact information',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 5 },
              storyFlags: { 'romance_started': true, 'slow_approach': true }
            }
          }
        ]
      },
      adventure: {
        title: 'The Map',
        content: `You are ${this.characterName}, a ${this.characterTraits.class || 'treasure hunter'} whose ${this.characterTraits.personality?.join(' and ') || 'adventurous spirit'} is legendary.

In a dusty antique shop, you discovered something incredible: an authentic map to the Lost Temple of the Sun God. Scholars thought it was a myth, but the map's details are too specific to be fake.

As you study it at your table, ${this.getRandomNPC()} approaches. "That map... I've been searching for it for years. We could split the treasure if you let me join you. I know these jungles better than anyone."`,
        sceneType: 'introduction',
        location: 'Adventurer\'s Tavern',
        choices: [
          {
            text: 'Form a partnership and plan the expedition',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 20 },
              storyFlags: { 'expedition_started': true, 'partnership_formed': true }
            }
          },
          {
            text: 'Agree but maintain control of the expedition',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 10 },
              storyFlags: { 'expedition_started': true, 'leader_role': true }
            }
          },
          {
            text: 'Test their knowledge before committing',
            consequences: {
              relationshipChanges: { [this.getRandomNPC()]: 5 },
              storyFlags: { 'expedition_started': true, 'cautious_partnership': true }
            }
          }
        ]
      }
    };

    return openings[this.genre];
  }

  private getChapterTemplates(): StoryTemplate[] {
    const templates = {
      fantasy: [
        {
          title: 'Into the Crystal Caverns',
          content: `The entrance to the Crystal Caverns looms before you. ${this.characterName}, your ${this.characterTraits.skills?.join(' and ') || 'skills'} will be tested here.

Inside, the walls pulse with an eerie blue light. Ancient runes cover every surface, and in the center of the chamber, you find ${this.getRandomNPC()} trapped in a magical barrier.

"Help me!" they cry out. "The dark entity is using me as bait. You must choose: free me quickly, or solve the rune puzzle to safely disable the trap."`,
          sceneType: 'challenge',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Break the barrier with force',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 10 },
                storyFlags: { 'barrier_destroyed': true },
                itemsLost: ['magic_essence']
              }
            },
            {
              text: 'Carefully solve the rune puzzle',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 20 },
                storyFlags: { 'puzzle_solved': true },
                itemsGained: ['ancient_knowledge']
              }
            },
            {
              text: 'Search for another way around',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 5 },
                storyFlags: { 'alternate_path': true },
                itemsGained: ['hidden_passage_key']
              }
            }
          ]
        },
        {
          title: 'The Dragon\'s Bargain',
          content: `Your journey leads you to Dragon's Peak. As ${this.characterName}, you stand before an ancient dragon, its scales shimmering like molten gold.

"Mortal," the dragon's voice rumbles, "I sense the darkness you seek to vanquish. I can grant you power, but everything has a price. What will you offer?"

${this.getRandomNPC()} whispers urgently, "Be careful. Dragons never make simple deals."`,
          sceneType: 'dialogue',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Offer your most precious possession',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 15 },
                storyFlags: { 'dragon_pact': true },
                itemsGained: ['dragon_blessing'],
                itemsLost: ['family_heirloom']
              }
            },
            {
              text: 'Pledge future service to the dragon',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 10 },
                storyFlags: { 'dragon_oath': true },
                itemsGained: ['dragon_scale']
              }
            },
            {
              text: 'Refuse the bargain politely',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 20 },
                storyFlags: { 'dragon_respect': true }
              }
            }
          ]
        }
      ],
      'sci-fi': [
        {
          title: 'The Containment Breach',
          content: `${this.characterName}, your sensors go wild as you approach the research lab. Something has definitely gone wrong.

Through the viewport, you see ${this.getRandomNPC()} trying to seal a containment unit. Inside, a creature of pure energy thrashes against its prison.

"The specimen is unstable!" they shout over the comm. "We can try to re-establish containment, destroy it, or evacuate and seal this section!"`,
          sceneType: 'action',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Help stabilize the containment field',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 25 },
                storyFlags: { 'specimen_contained': true },
                itemsGained: ['energy_sample']
              }
            },
            {
              text: 'Destroy the specimen to ensure safety',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 5 },
                storyFlags: { 'specimen_destroyed': true }
              }
            },
            {
              text: 'Evacuate and seal the section',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 15 },
                storyFlags: { 'section_sealed': true }
              }
            }
          ]
        },
        {
          title: 'First Contact Protocol',
          content: `Deep in the research station, ${this.characterName}, you discover something impossible: an alien intelligence, communicating through the ship's systems.

It's trying to tell you something. ${this.getRandomNPC()} monitors the translation matrices nervously. "This could change everything we know about the universe... or it could be a sophisticated trap."

The entity offers to share knowledge beyond human comprehension.`,
          sceneType: 'exploration',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Accept the knowledge transfer',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 10 },
                storyFlags: { 'knowledge_gained': true, 'alien_contact': true },
                itemsGained: ['alien_datacore']
              }
            },
            {
              text: 'Communicate but maintain distance',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 20 },
                storyFlags: { 'diplomatic_contact': true }
              }
            },
            {
              text: 'Terminate the connection immediately',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 5 },
                storyFlags: { 'contact_refused': true }
              }
            }
          ]
        }
      ],
      mystery: [
        {
          title: 'The Hidden Chamber',
          content: `${this.characterName}, your investigation of the manor leads you to a secret passage behind the library. The air grows cold as you descend.

In the hidden chamber, you find ${this.getRandomNPC()} examining old documents. "Look at this," they whisper. "The previous owner was involved in something... dark. These documents prove it."

But something doesn't add up. Your detective instincts tell you there's more to this story.`,
          sceneType: 'investigation',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Confront them about inconsistencies',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: -10 },
                storyFlags: { 'truth_revealed': true }
              }
            },
            {
              text: 'Gather more evidence before confronting',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 10 },
                storyFlags: { 'evidence_collected': true },
                itemsGained: ['key_evidence']
              }
            },
            {
              text: 'Play along to learn their true motives',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 15 },
                storyFlags: { 'undercover_approach': true }
              }
            }
          ]
        }
      ],
      horror: [
        {
          title: 'The Whispers',
          content: `The asylum's darkness presses in around you, ${this.characterName}. Whispers echo from empty rooms, speaking your name.

You find ${this.getRandomNPC()} in a cell, writing frantically on the walls. "The whispers... they know things. They're offering knowledge, power... but at what cost?"

The temperature drops. Something is coming.`,
          sceneType: 'horror',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Listen to the whispers',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 5 },
                storyFlags: { 'whispers_heard': true, 'sanity_lost': true },
                itemsGained: ['forbidden_knowledge']
              }
            },
            {
              text: 'Protect yourself and your ally',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 25 },
                storyFlags: { 'protection_successful': true }
              }
            },
            {
              text: 'Find a way to banish the entity',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 15 },
                storyFlags: { 'banishment_attempted': true }
              }
            }
          ]
        }
      ],
      romance: [
        {
          title: 'Unexpected Connection',
          content: `${this.characterName}, the time you've spent with ${this.getRandomNPC()} has been magical. Tonight, under the stars on the rooftop, they turn to you with vulnerability in their eyes.

"I need to tell you something," they begin. "This connection we have... it scares me. I've been hurt before, and I'm afraid of letting someone in again."

The city lights twinkle around you, and you can see they're waiting for your response.`,
          sceneType: 'emotional',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Share your own vulnerability',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 30 },
                storyFlags: { 'deep_connection': true, 'vulnerability_shared': true }
              }
            },
            {
              text: 'Reassure them gently',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 20 },
                storyFlags: { 'trust_building': true }
              }
            },
            {
              text: 'Suggest taking things slowly',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 15 },
                storyFlags: { 'slow_romance': true }
              }
            }
          ]
        }
      ],
      adventure: [
        {
          title: 'The Temple Trial',
          content: `${this.characterName}, you stand before the Temple's entrance. Ancient mechanisms guard the way forward.

${this.getRandomNPC()} studies the carvings. "This trial tests not just strength, but wisdom and courage. We must choose our path carefully."

Three doors stand before you, each with cryptic inscriptions about the challenges within.`,
          sceneType: 'challenge',
          location: this.getRandomLocation(),
          choices: [
            {
              text: 'Choose the door of strength',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 15 },
                storyFlags: { 'strength_path': true },
                itemsGained: ['warrior_token']
              }
            },
            {
              text: 'Choose the door of wisdom',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 20 },
                storyFlags: { 'wisdom_path': true },
                itemsGained: ['scholar_scroll']
              }
            },
            {
              text: 'Choose the door of courage',
              consequences: {
                relationshipChanges: { [this.getRandomNPC()]: 25 },
                storyFlags: { 'courage_path': true },
                itemsGained: ['hero_medallion']
              }
            }
          ]
        }
      ]
    };

    return templates[this.genre] || templates.fantasy;
  }

  private populateTemplate(template: StoryTemplate, previousChoiceIndex?: number): StoryTemplate {
    let content = template.content;

    if (previousChoiceIndex !== undefined) {
      const consequences = [
        "Your previous choice has led you here.",
        "The consequences of your decision ripple through the story.",
        "Your actions have shaped the path forward."
      ];
      content = consequences[previousChoiceIndex % consequences.length] + "\n\n" + content;
    }

    return {
      ...template,
      content: content.replace(/\$\{characterName\}/g, this.characterName)
    };
  }

  private getRandomNPC(): string {
    const npcList = NPCs[this.genre];
    return npcList[Math.floor(Math.random() * npcList.length)];
  }

  private getRandomLocation(): string {
    const locationList = locations[this.genre];
    return locationList[Math.floor(Math.random() * locationList.length)];
  }

  updateState(newState: Partial<StoryState>): void {
    this.storyState = { ...this.storyState, ...newState };
  }

  getState(): StoryState {
    return this.storyState;
  }
}
