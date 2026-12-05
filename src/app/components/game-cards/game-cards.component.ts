import { Component } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { MatCard } from '@angular/material/card';

interface Game {
  name: string;
  status: 'Internal testing' | 'Closed beta';
  description: string;
  icon: string;
  privacyPolicy?: string;
}

@Component({
  selector: 'app-game-cards',
  standalone: true,
  imports: [MatCard, MatAnchor],
  templateUrl: './game-cards.component.html',
  styleUrl: './game-cards.component.css'
})
export class GameCardsComponent {
  readonly games: Game[] = [
    {
      name: 'The Shirtless Alibi',
      status: 'Closed beta',
      description: 'A murder-mystery logic puzzle. Read the clues, place the suspects and work out who was alone with the victim. 80 cases, every one solvable by pure deduction.',
      icon: '/games/the-shirtless-alibi.png',
      privacyPolicy: '/the-shirtless-alibi/privacy-policy/'
    },
    {
      name: 'Color Blocks',
      status: 'Closed beta',
      description: 'A colour-sorting puzzle game. Sort the messy, entangled containers by colour to proceed to the next level!',
      icon: '/games/color-blocks.png',
      privacyPolicy: '/color-blocks/privacy-policy/'
    },
    {
      name: 'Color Blocks 2',
      status: 'Closed beta',
      description: 'A casual puzzle about sorting and stacking colours. Chase the highest score you can while the game gets harder the longer you play.',
      icon: '/games/color-blocks-2.png',
      privacyPolicy: '/color-blocks-2/privacy-policy/'
    },
    {
      name: 'Cauldron Cascade',
      status: 'Closed beta',
      description: 'Pick a marble, start a chain and brew potions to pass your alchemy exams. A roguelite puzzle game with charms, special marbles and examiners who bend the rules.',
      icon: '/games/cauldron-cascade.png',
      privacyPolicy: '/cauldron-cascade/privacy-policy/'
    },
    {
      name: 'Ledgers & Legends',
      status: 'Closed beta',
      description: "Run a guild in the wild kingdom of Corriveth. Send heroes out on quests, craft their gear, sell the loot in your shop, and research a tech tree that lets the guild run itself, even while you're away.",
      icon: '/games/ledgers-and-legends.png',
      privacyPolicy: '/ledgers-and-legends/privacy-policy/'
    }
  ];
}
