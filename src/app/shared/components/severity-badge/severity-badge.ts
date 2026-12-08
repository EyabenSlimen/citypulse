import { Component, computed, input } from '@angular/core';
import { AlertSeverity } from '../../../models/alert.model';

@Component({
  selector: 'app-severity-badge',
  templateUrl: './severity-badge.html',
  styleUrl: './severity-badge.css',
})
export class SeverityBadge {
  severity = input.required<AlertSeverity>();

  icon = computed(() => {
    switch (this.severity()) {
      case 'faible':
        return 'bg-emerald-500 dark:bg-emerald-400';
      case 'moyenne':
        return 'bg-[#F59E0B]';
      default:
        return 'bg-red-500 dark:bg-red-400';
    }
  });

  classes = computed(() => {
    switch (this.severity()) {
      case 'faible':
        return 'border border-[#286449]/30 bg-[#286449]/10 text-[#286449] dark:text-emerald-300';
      case 'moyenne':
        return 'border border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#8c6424] dark:text-[#F59E0B]';
      default:
        return 'border border-[#a6403b]/30 bg-[#a6403b]/10 text-[#a6403b] dark:text-red-300 animate-pulse';
    }
  });
}
