import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-stackimplementation',
  templateUrl: './stackimplementation.component.html', 
  styleUrls: ['./stackimplementation.component.scss'] 
})
export class StackimplementationComponent implements OnInit {
  elementId:string;
  constructor() { this.elementId = "one"; }
  tabChange(event:Event){
    this.elementId = (event.target as Element).id;
  }

  selectedLanguage: string = 'java'; // Default to Java
  
  selectLanguage(language: string) {
    this.selectedLanguage = language;
  }
  ngOnInit(): void {
  }

  setVideoSpeed(speed: number){
    var video = <HTMLMediaElement>document.getElementById('play');
    video.playbackRate = speed;
  }
}
