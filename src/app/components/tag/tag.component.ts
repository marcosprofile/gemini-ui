import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-tag',
    templateUrl: './tag.component.html',
    styleUrl: './tag.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TagComponent {
  @Input() text: string = 'Testar o Gemini Advanced'
}
