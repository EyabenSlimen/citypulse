import { Pipe, PipeTransform } from '@angular/core';
import { Shop } from '../../models/shop';

export type OpenStatus = 'open' | 'soon' | 'closed';

@Pipe({ name: 'openStatus' })
export class OpenStatusPipe implements PipeTransform {
  transform({ openTime, closeTime }: Shop): OpenStatus {
    const toMin = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);
    const now = new Date().getHours() * 60 + new Date().getMinutes();
    if (now < toMin(openTime) || now >= toMin(closeTime)) return 'closed';
    return toMin(closeTime) - now <= 60 ? 'soon' : 'open';
  }
}