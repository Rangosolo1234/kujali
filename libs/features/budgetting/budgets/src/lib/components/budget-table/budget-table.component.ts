import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { Budget } from '../../../../../../model/budgetting/budgets/src/lib/budget.interface';

@Component({
  selector: 'kujali-budget-table',
  standalone: true,
  // Empty imports array proves we don't need CommonModule for *ngFor
  imports: [], 
  template: `
    <div class="budget-table-container">
      @if (budgets().length > 0) {
        <div class="table-header">
          <span class="col">Budget Name</span>
          <span class="col">Amount</span>
        </div>

        @for (budget of budgets(); track budget.id) {
          <div class="table-row">
            <span class="col">{{ budget.name }}</span>
            <span class="col">{{ budget.amount }}</span>
          </div>
        }
      } @else {
        <div class="empty-state">No budgets available.</div>
      }
    </div>
  `,
  styleUrls: ['./budget-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BudgetTableComponent {
  budgets = input.required<Budget[]>();
}