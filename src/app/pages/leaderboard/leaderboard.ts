import { Component } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { EvaluationService } from '../../services/evaluation';

@Component({
  selector: 'app-leaderboard',
  imports: [],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css',
})
export class Leaderboard {
  constructor(private evaluationService: EvaluationService) {}

  leaderboardResource = rxResource({
    stream: () => this.evaluationService.getLeaderboard(),
  });
}
