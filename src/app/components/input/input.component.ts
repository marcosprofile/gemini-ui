import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-input',
    templateUrl: './input.component.html',
    styleUrl: './input.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class InputComponent {
  @Input() placeholder: string = "placeholder"
}
