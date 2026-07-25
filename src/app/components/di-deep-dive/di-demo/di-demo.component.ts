import { Component, inject } from '@angular/core';
import { APP_CONFIG } from '../../../tokens/app-config.token';
import { GREETER } from '../../../tokens/greeter.token';
import { LOGGER } from '../../../tokens/logger.token';
import { InstanceIdService } from '../../../services/instance-id.service';
import { ScopedBoxComponent } from '../scoped-box/scoped-box.component';

@Component({
  selector: 'app-di-demo',
  standalone: true,
  imports: [ScopedBoxComponent],
  templateUrl: './di-demo.component.html',
  styleUrl: './di-demo.component.css',
})
export class DiDemoComponent {
  config = inject(APP_CONFIG); // useValue
  greeting = inject(GREETER).greet('Viswa'); // useClass
  logLine = inject(LOGGER)('Component initialized'); // useFactory

  // Injected here at the root injector — shared with anything else that injects it
  // without a component providing its own (contrast with the two scoped boxes below).
  rootId = inject(InstanceIdService).id;
}
