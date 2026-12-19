import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-location',
    templateUrl: './location.component.html',
    styleUrl: './location.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LocationComponent {
  @Input() locale: string = 'Avenida Paulista, São Paulo - SP, Brasil'
}
