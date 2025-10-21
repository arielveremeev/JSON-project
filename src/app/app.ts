import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

type Thing = {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('JSON');

  // 1) Define JSON as a string in the parent component
  protected readonly modelJson = `{
    "things": [
      { "id": 1, "name": "Red Bicycle", "category": "Sports", "price": 129.99, "inStock": true },
      { "id": 2, "name": "Blue Helmet", "category": "Safety", "price": 39.5, "inStock": true },
      { "id": 3, "name": "Water Bottle", "category": "Accessories", "price": 12.0, "inStock": false },
      { "id": 4, "name": "Camping Lantern", "category": "Outdoors", "price": 45.25, "inStock": true }
    ]
  }`;

  // 2) Parse it into a typed model and expose for template
  protected model: { things: Thing[] } | null = null;
  protected parseError: string | null = null;

  constructor() {
    this.parseModel();
  }

  protected parseModel() {
    try {
      const parsed = JSON.parse(this.modelJson) as { things: Thing[] };
      // basic validation
      if (!parsed || !Array.isArray(parsed.things)) {
        throw new Error('Invalid model shape: missing "things" array');
      }
      this.model = parsed;
      this.parseError = null;
    } catch (err: any) {
      this.model = null;
      this.parseError = err?.message ?? String(err);
    }
  }
}
