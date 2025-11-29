export class AddNoteToBudgetCommand {
  budgetId: string;
  content: string;
  authorId: string;
  timestamp: Date;

  constructor(data: { budgetId: string; content: string; authorId: string }) {
    this.budgetId = data.budgetId;
    this.content = data.content;
    this.authorId = data.authorId;
    this.timestamp = new Date();
  }
}