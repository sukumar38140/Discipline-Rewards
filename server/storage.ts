import { type Behavior, type InsertBehavior } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getBehavior(id: string): Promise<Behavior | undefined>;
  getAllBehaviors(): Promise<Behavior[]>;
  createBehavior(behavior: InsertBehavior): Promise<Behavior>;
}

export class MemStorage implements IStorage {
  private behaviors: Map<string, Behavior>;

  constructor() {
    this.behaviors = new Map();
  }

  async getBehavior(id: string): Promise<Behavior | undefined> {
    return this.behaviors.get(id);
  }

  async getAllBehaviors(): Promise<Behavior[]> {
    return Array.from(this.behaviors.values());
  }

  async createBehavior(insertBehavior: InsertBehavior): Promise<Behavior> {
    const id = randomUUID();
    const behavior: Behavior = { 
      ...insertBehavior, 
      id,
      timestamp: new Date()
    };
    this.behaviors.set(id, behavior);
    return behavior;
  }
}

export const storage = new MemStorage();
