import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Categoriaservice } from '../../../services/categoriaservice';
import { CategoriaDTO } from '../../../models/CategoriaDTO';

@Component({
  selector: 'app-catinsertcomponent',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
  ],
  templateUrl: './catinsertcomponent.html',
  styleUrl: './catinsertcomponent.css',
})
export class Catinsertcomponent implements OnInit {
  form: FormGroup;
  guardando = signal(false);
  idEditando = signal<number | null>(null);

  constructor(
    private fb: FormBuilder,
    private cS: Categoriaservice,
    private route: ActivatedRoute,
    private router: Router,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      nombreCategoria: ['', [Validators.required, Validators.maxLength(100)]],
      descripcionCategoria: ['', [Validators.required, Validators.maxLength(255)]],
      activoCategoria: [true],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.idEditando.set(id);
      this.cS.getById(id).subscribe({
        next: (cat) => {
          this.form.patchValue({
            nombreCategoria: cat.nombreCategoria,
            descripcionCategoria: cat.descripcionCategoria,
            activoCategoria: cat.activoCategoria,
          });
        },
        error: () => {
          this.snack.open('No se pudo cargar la categoría a editar', 'OK', { duration: 3500 });
          this.router.navigate(['/categorias/listar']);
        },
      });
    }
  }

  registrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const id = this.idEditando();
    const payload: CategoriaDTO = {
      ...new CategoriaDTO(),
      ...this.form.value,
      ...(id !== null ? { idCategoria: id } : {}),
    };

    this.guardando.set(true);
    const peticion$ = id !== null ? this.cS.update(payload) : this.cS.insert(payload);

    peticion$.subscribe({
      next: () => {
        this.snack.open(
          id !== null ? 'Categoría actualizada' : 'Categoría registrada',
          'OK',
          { duration: 2500 }
        );
        this.router.navigate(['/categorias/listar']);
      },
      error: (err) => {
        this.guardando.set(false);
        this.snack.open(
          err.error?.message ?? (id !== null ? 'Ocurrió un error al actualizar' : 'Ocurrió un error al registrar'),
          'OK',
          { duration: 4000 }
        );
      },
    });
  }
}