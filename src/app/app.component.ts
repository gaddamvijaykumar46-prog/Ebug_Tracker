import { Component } from '@angular/core';
import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import { MatExpansionPanelDescription } from '@angular/material/expansion';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'EBug_Tracker';
  editorContent:any="<p>hi</P>"
  public Editor=ClassicEditor
}
