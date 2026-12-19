import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-text',
    templateUrl: './text.component.html',
    styleUrl: './text.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TextComponent {
  @Input() cor: string = ''
  @Input() texto: string = ''
}
