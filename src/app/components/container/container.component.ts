import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-container',
    templateUrl: './container.component.html',
    styleUrl: './container.component.css',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ContainerComponent {

}
