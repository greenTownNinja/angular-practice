import { Component, inject, input } from '@angular/core';
import { InstanceIdService } from '../../../services/instance-id.service';

@Component({
  selector: 'app-scoped-box',
  standalone: true,
  // Re-providing here creates a fresh InstanceIdService for every <app-scoped-box>,
  // shadowing the root-level provider for this component (and its children).
  providers: [InstanceIdService],
  templateUrl: './scoped-box.component.html',
  styleUrl: './scoped-box.component.css',
})
export class ScopedBoxComponent {
  label = input('');
  private instanceId = inject(InstanceIdService);
  id = this.instanceId.id;
}
