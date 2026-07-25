import { Component } from '@angular/core';
import { CardComponent } from '../card/card.component';
import { PanelComponent } from '../panel/panel.component';

@Component({
  selector: 'app-content-projection-demo',
  standalone: true,
  imports: [CardComponent, PanelComponent],
  templateUrl: './content-projection-demo.component.html',
  styleUrl: './content-projection-demo.component.css',
})
export class ContentProjectionDemoComponent {}
