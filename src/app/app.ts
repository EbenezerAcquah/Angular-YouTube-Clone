import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Sidebar } from "./sidebar/sidebar";
import { Container } from "./container/container";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, Container],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('youtube-clone');
}
