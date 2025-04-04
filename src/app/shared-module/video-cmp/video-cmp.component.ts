import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
//@ts-ignore
import { SafePipe } from '../../SafePipe';

@Component({
  selector: 'app-video-cmp',
  templateUrl: './video-cmp.component.html',
  styleUrls: ['./video-cmp.component.scss']
})
export class VideoCmpComponent implements OnInit, OnChanges {

  @Input() public resources: any[] = []; // Updated input to match new JSON structure
  @Input() public url?: any;
  @Input() public audioData?: any = [];

  videoUrl: string = '';
  audioUrl: string = '';
  isYouTube: boolean = false;
  selectedLanguage: string = '';
  availableLanguages: string[] = [];
  actButton: number = 1.0;

  constructor() { }

  ngOnInit(): void {
    if (this.resources.length > 0) {
      this.initializeDefaultLanguage();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['resources'] && this.resources.length > 0) {
      this.initializeDefaultLanguage();
    }
  }

  initializeDefaultLanguage(): void {
    this.availableLanguages = this.resources
      .filter(resource => resource?.video && typeof resource.video === "string" && resource.video.trim() !== "")
      .map(resource => resource.language);
      
    // Set default video & audio to the first resource
    if (this.resources.length > 0) {
      this.changeMedia(this.resources[0].language);
    }
  }

  changeMedia(language: string): void {
    const selectedResource = this.resources.find(res => res.language === language);
    if (selectedResource) {
      this.selectedLanguage = language;
      this.videoUrl = selectedResource.video;
      this.audioUrl = selectedResource.audio;
      this.isYouTube = this.videoUrl.includes("youtube.com") || this.videoUrl.includes("youtu.be");

      if (!this.isYouTube) {
        // Synchronize video & audio only for direct URLs
        setTimeout(() => this.setupMediaSync(), 100);
      }
    }
  }

  setupMediaSync(): void {
    const video = document.getElementById('videoPlayer') as HTMLMediaElement;
    const audio = document.getElementById('audioPlayer') as HTMLMediaElement;

    if (video && audio) {
      let syncTime = true;

      video.onplay = () => {
        audio.play();
        if (syncTime) {
          audio.currentTime = video.currentTime;
          syncTime = false;
        }
      };

      video.onpause = () => {
        audio.pause();
        syncTime = true;
      };

      video.onseeked = () => {
        audio.currentTime = video.currentTime;
      };

      video.onratechange = () => {
        audio.playbackRate = video.playbackRate;
      };
    }
  }

  setVideoSpeed(speed: number): void {
    this.actButton = speed;
    const video = document.getElementById('videoPlayer') as HTMLMediaElement;
    const audio = document.getElementById('audioPlayer') as HTMLMediaElement;

    if (video) {
      video.playbackRate = speed;
    }
    if (audio && !this.isYouTube) {
      audio.playbackRate = speed;
    }
  }
}
