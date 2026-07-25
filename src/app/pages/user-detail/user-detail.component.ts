import { Component, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { User } from '../../services/user.service';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css',
})
export class UserDetailComponent {
  // Bound automatically from the ':id' route param — see withComponentInputBinding() in app.config.ts.
  id = input('');

  // Bound automatically from the 'user' resolve key (same input-binding mechanism, but for resolved data).
  user = input<User>();

  private route = inject(ActivatedRoute);

  // Read the 'tab' query param the manual way, for contrast with the input-binding approach above.
  tab = toSignal(this.route.queryParamMap.pipe(map((params) => params.get('tab') ?? 'profile')), {
    initialValue: 'profile',
  });
}
