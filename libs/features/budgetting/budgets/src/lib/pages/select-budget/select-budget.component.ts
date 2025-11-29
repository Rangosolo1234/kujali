import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BudgetsService } from '../../../../services/budgets.service';

@Component({
  selector: 'kujali-select-budget-page',
  templateUrl: './select-budget.component.html',
  styleUrls: ['./select-budget.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SelectBudgetPageComponent {
  // Modern Injection (No Constructor)
  private readonly budgetsService = inject(BudgetsService);

  private readonly allBudgets = toSignal(
    this.budgetsService.getAllBudgets(), 
    { initialValue: [] }
  );

  //Replace complex RxJS pipes and async pipes
  readonly vm = computed(() => {
    const data = this.allBudgets();
    return {
      budgets: data,
      isLoading: false,
      hasData: data.length > 0
    };
  });
}