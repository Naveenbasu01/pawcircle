import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-def-loader',
  imports: [],
  templateUrl: './def-loader.html',
  styleUrl: './def-loader.scss',
})
export class DefLoader {
  @Input() bgColor: string = 'white';
}
