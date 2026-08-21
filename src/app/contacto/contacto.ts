import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder,FormGroup,ReactiveFormsModule,Validators} from '@angular/forms';
import { CanComponentDeactivate } from '../guards/unsaved-guard';


@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './contacto.html'
})
export class Contacto
  implements CanComponentDeactivate {

  contactoForm: FormGroup;

  enviado = false;

  constructor(
    private fb: FormBuilder
  ) {

    this.contactoForm =
      this.fb.group({

        nombre: [
          '',
          Validators.required
        ],

        email: [
          '',
          [
            Validators.required,
            Validators.email
          ]
        ],

        mensaje: [
          '',
          [
            Validators.required,
            Validators.minLength(10)
          ]
        ]

      });

  }

  enviar(): void {

    if (this.contactoForm.invalid) {

      this.contactoForm.markAllAsTouched();

      return;
    }

    console.log(
      'Formulario enviado:',
      this.contactoForm.value
    );

    this.enviado = true;

    this.contactoForm.markAsPristine();
  }

  canDeactivate(): boolean {

    if (
      this.contactoForm.dirty &&
      !this.enviado
    ) {

      return confirm(
        'Tienes cambios sin guardar. ¿Seguro que deseas salir?'
      );
    }

    return true;
  }
}