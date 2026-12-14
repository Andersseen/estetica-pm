import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { VoltSwitch } from '@voltui/components';
import { LmnMoonIcon } from 'lumen-icons/moon';
import { LmnSunIcon } from 'lumen-icons/sun';
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-theme-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [VoltSwitch, LmnMoonIcon, LmnSunIcon],
  template: `
    <span class="inline-flex items-center gap-2">
      <lmn-moon [size]="16" class="hidden sm:inline-flex" />
      <volt-switch
        ariaLabel="Cambiar entre tema claro y oscuro"
        [checked]="!theme.dark()"
        (checkedChange)="theme.setDark(!$event)"
      />
      <lmn-sun [size]="16" class="hidden sm:inline-flex" />
    </span>
  `,
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);
}
