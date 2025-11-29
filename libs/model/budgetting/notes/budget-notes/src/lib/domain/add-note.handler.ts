// Relative path to reach 'libs/util' from this nested folder
import { FunctionHandler } from '../../../../../../../util/ngfi/functions/src/lib/function-handler.class.ts';
import { AddNoteToBudgetCommand } from './add-note.command';

// Defining strict results type
export type AddNoteToBudgetResult = void;

// Strict interface
export interface ICommandHandler<TCommand> {
  execute(command: TCommand): Promise<void>;
}

// Implementing the Handler
export class AddNoteToBudgetHandler 
  extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult> 
  implements ICommandHandler<AddNoteToBudgetCommand> {

  async execute(command: AddNoteToBudgetCommand): Promise<void> {
    const { budgetId, content } = command;

    // Validation
    if (!budgetId || !content || content.trim() === '') {
      throw new Error('Validation Error: Budget ID and Content are required.');
    }

    // Data Access
    const repository = this.context.getRepository('budget-notes');

    // Logic
    await repository.addNote({
      parentId: budgetId,
      note: content,
      author: command.authorId,
      date: command.timestamp
    });

    this.context.logger.info(`Note added to budget ${budgetId}`);
  }
}