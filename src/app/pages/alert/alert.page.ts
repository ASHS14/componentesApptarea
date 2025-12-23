import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.page.html',
  styleUrls: ['./alert.page.scss'],
  standalone: false,
})
export class AlertPage implements OnInit {

  handlerMessage = '';
  roleMessage = '';

  constructor(private alertCtrl: AlertController) {}

  ngOnInit() {}

  async presentAlert() {
    const alert = await this.alertCtrl.create({
      backdropDismiss: false,
      header: 'Alert',
      subHeader: 'Important message',
      message: 'This is an alert!',
      buttons: ['OK']
    });

    await alert.present();

    const result = await alert.onDidDismiss();
    this.roleMessage = `Botón presionado: ${result.role}`;
  }

  async presentAlertMultilpeButton() {
    const alert = await this.alertCtrl.create({
      backdropDismiss: false,
      header: 'Alert',
      subHeader: 'Important message',
      message: 'This is an alert!',
      buttons: ['Cancel', 'Open Modal', 'Delete']
    });

    await alert.present();

    const result = await alert.onDidDismiss();
    this.roleMessage = `Botón presionado: ${result.role}`;
  }

  async presentAlertMultilpeButtonAction() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Acción',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            this.handlerMessage = 'Alert canceled';
          }
        },
        {
          text: 'OK',
          role: 'confirm',
          handler: () => {
            this.handlerMessage = 'Alert confirmed';
          }
        }
      ]
    });

    await alert.present();

    const result = await alert.onDidDismiss();
    this.roleMessage = `Rol seleccionado: ${result.role}`;
  }
}
