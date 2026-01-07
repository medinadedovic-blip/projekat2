import { Component } from '@angular/core';

@Component({
  selector: 'app-student-fun',
  templateUrl: './student-fun.component.html',
  styleUrls: ['./student-fun.component.css']
})
export class StudentFunComponent {

  openTool(toolName: string) {
    if (toolName === 'vision-board') {
      window.open('/assets/vision-board/index.html', '_blank');
    } else if (toolName === 'kviz') {
      window.open('/assets/kviz/kviz_index.html', '_blank');
    } else if (toolName === 'whiteboard') {
      window.open('/assets/whiteboard/whiteboard.html', '_blank');
    }
  }
}