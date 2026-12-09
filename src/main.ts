
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter , withInMemoryScrolling } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import './global_styles.css';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled'
      })
    )
  ]
}).catch(error => console.error(error));
