import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-sort1and2',
  templateUrl: './sort1and2.component.html', 
  styleUrls: ['./sort1and2.component.scss'] 
})
export class Sort1and2Component implements OnInit {
  elementId:string;
  elementId2:string;
  animationResource : any[] = [];

  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one";
    this.elementId2="approach1";
    this.animationResource = mediaData.DsAnimations.Sorting.Sort_an_array_of_0s_1s_and_2s.resources;
   }
  mainTab(event:Event){
    this.elementId=(event.target as Element).id;
    this.elementId2="approach1";
  }


  tabChange(event:Event){
    this.elementId2 = (event.target as Element).id;
  }

  selectedApproach: string = 'approach1'; // Default to Approach 1
  selectedLanguage: string = 'java'; // Default to Java

  selectApproach(approach: string) {
    this.selectedApproach = approach;
    this.selectedLanguage = 'java'; // Reset to default language tab
  }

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
