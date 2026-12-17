import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = signal(DATA);
  private readonly grid1 = viewChild.required<IgxGridComponent>('grid1');

  // 列のリサイズ時に、編集モードを終了する
  protected onResize(): void {
    this.grid1().endEdit(true);
  }
}
