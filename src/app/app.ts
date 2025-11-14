import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Header } from "./header/header";
import { Sidebar } from "./sidebar/sidebar";
import { Container } from "./container/container";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, Container, RouterLinkWithHref,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('youtube-clone');
}
