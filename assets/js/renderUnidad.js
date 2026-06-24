// --- RENDERUNIDAD.JS ---

const RenderUnidad = {
  render(container, semanaId, unidadId) {
    const semana = App.semanas.find(s => s.id === semanaId);
    const units = App.unidades.filter(u => u.semanaId === semanaId);
    const unitIndex = units.findIndex(u => u.id === unidadId);
    
    if (!semana || unitIndex === -1) {
      Router.navigate('#/inicio');
      return;
    }

    const unit = units[unitIndex];
    const nextUnit = units[unitIndex + 1];
    const prevUnit = units[unitIndex - 1];

    // Mark unit as viewed
    Estado.marcarUnidadVista(unidadId);

    // Breadcrumb and headers
    const progressPercent = Math.round(((unitIndex + 1) / units.length) * 100);

    let html = `
      <section class="unidad-view">
        <!-- Breadcrumb navigation -->
        <div style="font-size: 0.88rem; color: var(--text-light); margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
          <a href="#/inicio">Inicio</a> <i class="fas fa-chevron-right" style="font-size: 0.7rem;"></i> 
          <a href="#/modulo/${semana.moduloId}">Módulo ${semana.moduloId.replace('m', '')}</a> <i class="fas fa-chevron-right" style="font-size: 0.7rem;"></i> 
          <a href="#/semana/${semanaId}">${semana.codigoAnterior}</a> <i class="fas fa-chevron-right" style="font-size: 0.7rem;"></i> 
          <span style="color: var(--ucr-dark); font-weight: 700;">Paso ${unitIndex + 1}</span>
        </div>

        <!-- Progress within week -->
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-bottom: 20px; background-color: var(--white); padding: 10px 20px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); border: 1px solid var(--border-color);">
          <span style="font-size: 0.85rem; color: var(--text-light); font-weight: 700; text-transform: uppercase;">
            Paso ${unitIndex + 1} de ${units.length}
          </span>
          <div style="display: flex; align-items: center; gap: 15px; flex-grow: 1; max-width: 300px;">
            <div class="progress-bar-bg" style="height: 6px; width: 100%;">
              <div class="progress-bar-fill" style="width: ${progressPercent}%; background-color: var(--ucr-blue);"></div>
            </div>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-light); min-width: 35px;">${progressPercent}%</span>
          </div>
          <span class="badge-tipo ${unit.tipo}">${unit.tipo.replace('_', ' ')}</span>
        </div>

        <!-- Unit Main Card -->
        <div class="unit-body-card">
          <h2>${unit.titulo}</h2>
          
          <!-- Injected Content with Tooltips -->
          <div class="unit-content-text" style="font-size: 1.05rem; line-height: 1.7; color: #333; margin-bottom: 25px;">
            ${App.injectGlossaryTooltips(unit.html)}
          </div>

          <!-- Evidence block if Reto or Hacer -->
          ${unit.requiereAccion && unit.tipo !== 'rubrica' ? this.renderEvidenceBlock(unidadId, unit) : ''}

          <!-- Rubric Assessment block if Rubrica -->
          ${unit.tipo === 'rubrica' ? this.renderRubricBlock(semanaId) : ''}
        </div>

        <!-- Bottom Navigation buttons -->
        <div style="display: flex; justify-content: space-between; gap: 15px; margin-bottom: 50px;">
          <!-- Prev button -->
          ${prevUnit ? `
            <a href="#/unidad/${semanaId}/${prevUnit.id}" class="btn btn-secondary"><i class="fas fa-chevron-left"></i> Anterior</a>
          ` : `
            <a href="#/semana/${semanaId}" class="btn btn-secondary"><i class="fas fa-chevron-left"></i> Volver a la Semana</a>
          `}

          <!-- Next / Complete button -->
          ${nextUnit ? `
            <button id="btn-next-step" class="btn btn-primary">${unit.boton} <i class="fas fa-chevron-right"></i></button>
          ` : `
            <button id="btn-finish-week" class="btn btn-warning">${unit.boton} <i class="fas fa-check-double"></i></button>
          `}
        </div>
      </section>
    `;

    container.innerHTML = html;

    // Attach Action Listeners
    this.attachListeners(semanaId, unidadId, unitIndex, units);
  },

  renderEvidenceBlock(unidadId, unit) {
    const saved = Estado.datos.evidencias[unidadId] || { url: '', nota: '', archivoLocalName: '' };
    const isCompartir = unit.tipo === 'compartir';
    
    return `
      <div class="evidence-field-box" style="margin-top: 25px; border-top: 3px solid ${isCompartir ? 'var(--ucr-celeste)' : 'var(--ucr-blue)'};">
        <h4><i class="fas ${isCompartir ? 'fa-share-alt' : 'fa-folder-open'}" style="color: var(--ucr-blue);"></i> ${isCompartir ? 'Registro de Participación (Padlet)' : 'Registro de Evidencia'}</h4>
        <p style="font-size: 0.88rem; color: var(--text-light); margin-bottom: 15px;">
          ${isCompartir ? 
            `<strong>Actividad Principal:</strong> Comparta su reflexión y aportes en el enlace de Padlet provisto en la sección de arriba.<br>
             <strong>Registro Local (Opcional):</strong> A continuación, si lo desea, puede pegar el enlace de su post de Padlet y registrar notas personales para guardarlas de forma privada en su portafolio en este navegador.` : 
            `${unit.entregable ? `<strong>Entregable semanal:</strong> ${unit.entregable}<br>` : ''}
             Pegue el enlace de su trabajo y agregue comentarios. Los datos se guardan **únicamente** en su navegador de forma local.`
          }
        </p>

        <div style="margin-bottom: 15px;">
          <label style="font-size: 0.88rem; font-weight: 700; color: var(--ucr-dark); display: block; margin-bottom: 5px;">
            ${isCompartir ? 'Enlace a su publicación de Padlet (opcional):' : 'Enlace de evidencia (Google Drive, Canva, Padlet, etc.):'}
          </label>
          <input type="url" id="evidence-url" class="interactive-input" style="margin: 0;" placeholder="https://..." value="${saved.url}">
        </div>

        <div style="margin-bottom: 15px;">
          <label style="font-size: 0.88rem; font-weight: 700; color: var(--ucr-dark); display: block; margin-bottom: 5px;">
            ${isCompartir ? 'Notas o reflexiones personales sobre lo compartido (opcional):' : 'Notas y reflexiones de la práctica:'}
          </label>
          <textarea id="evidence-nota" class="interactive-input" style="margin: 0;" placeholder="Escriba aquí sus observaciones o los resultados obtenidos...">${saved.nota}</textarea>
        </div>

        ${!isCompartir ? `
        <div style="margin-bottom: 15px;">
          <label style="font-size: 0.88rem; font-weight: 700; color: var(--ucr-dark); display: block; margin-bottom: 5px;">Archivo de soporte (opcional - registro local de metadatos):</label>
          <div style="display: flex; gap: 10px; align-items: center;">
            <input type="file" id="evidence-file" style="display: none;">
            <button type="button" id="btn-trigger-file" class="btn btn-secondary" style="padding: 8px 15px; font-size: 0.85rem;"><i class="fas fa-paperclip"></i> Vincular Archivo</button>
            <span id="evidence-file-name" style="font-size: 0.85rem; color: var(--text-light);">${saved.archivoLocalName || 'Ningún archivo seleccionado'}</span>
          </div>
        </div>
        ` : ''}

        <div style="background-color: #fffaf0; border: 1px solid #ffe8cc; padding: 10px 12px; border-radius: var(--radius-sm); font-size: 0.8rem; color: #d97706; margin-bottom: 15px;">
          <i class="fas fa-user-shield"></i> **Nota de Privacidad**: No incluya nombres de clientes, claves, correos reales ni datos financieros sensibles de terceros.
        </div>

        <button type="button" id="btn-save-evidence" class="btn btn-primary" style="padding: 8px 16px; font-size: 0.88rem;"><i class="fas fa-save"></i> Guardar Registro</button>
        <span id="evidence-save-status" class="evidence-status ${saved.url || saved.nota ? 'saved' : 'pending'}" style="margin-left: 15px;">
          ${saved.url || saved.nota ? '<i class="fas fa-check"></i> Guardado en este navegador' : 'Pendiente de guardar'}
        </span>
      </div>
    `;
  },

  renderRubricBlock(semanaId) {
    return `
      <div class="rubric-eval-view" style="margin-top: 20px; text-align: center; padding: 20px;">
        <div style="font-size: 3.5rem; color: var(--accent-green); margin-bottom: 15px;">
          <i class="fas fa-check-circle"></i>
        </div>
        <h4 style="font-size: 1.35rem; color: var(--ucr-dark); margin-bottom: 10px; font-family: 'Montserrat', sans-serif;">
          ¡Ha llegado al final de la semana de aprendizaje!
        </h4>
        <p style="font-size: 0.95rem; color: var(--text-light); max-width: 600px; margin: 0 auto 20px auto; line-height: 1.6;">
          Ha completado con éxito todas las lecturas, retos prácticos y reflexiones diseñadas para esta semana. Declare la semana como completada a continuación para registrar su progreso.
        </p>

        <div style="background-color: #f8fafc; border: 1px solid var(--border-color); padding: 15px; border-radius: var(--radius-md); max-width: 550px; margin: 0 auto; text-align: left; border-left: 4px solid var(--ucr-blue);">
          <strong style="color: var(--ucr-dark); display: block; margin-bottom: 6px; font-size: 0.9rem;">
            <i class="fas fa-info-circle" style="color: var(--ucr-blue);"></i> Nota sobre la evaluación académica:
          </strong>
          <span style="font-size: 0.85rem; color: var(--text-light); line-height: 1.5; display: block;">
            Las matrices de rúbrica detalladas para la calificación docente de entregables se encuentran alojadas de manera exclusiva en el nuevo <strong>Espacio del Evaluador</strong> (disponible en el menú lateral izquierdo). No es necesario realizar una autoevaluación interactiva aquí.
          </span>
        </div>
      </div>
    `;
  },

  attachListeners(semanaId, unidadId, unitIndex, units) {
    const unit = units[unitIndex];
    const nextUnit = units[unitIndex + 1];

    // Next step button listener
    const btnNext = document.getElementById('btn-next-step');
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        // If it requires action and is not saved yet, warn or save it automatically
        if (unit.requiereAccion && unit.tipo !== 'rubrica') {
          this.autoSaveEvidence(unidadId);
        }

        // Navigate to next
        Router.navigate(`#/unidad/${semanaId}/${nextUnit.id}`);
      });
    }

    // Finish week button listener
    const btnFinish = document.getElementById('btn-finish-week');
    if (btnFinish) {
      btnFinish.addEventListener('click', () => {
        if (unit.requiereAccion && unit.tipo !== 'rubrica') {
          this.autoSaveEvidence(unidadId);
        } else if (unit.tipo === 'rubrica') {
          // Save week completion directly
          Estado.guardarAutoevaluacion(semanaId, {});
          Estado.marcarUnidadCompletada(unidadId);
          alert("¡Felicidades! Ha declarado esta semana de aprendizaje finalizada.");
        }
        Router.navigate(`#/modulo/${App.getModuleIdByWeekId(semanaId)}`);
      });
    }

    // Evidence attachments
    const btnTriggerFile = document.getElementById('btn-trigger-file');
    const fileInput = document.getElementById('evidence-file');
    const fileNameSpan = document.getElementById('evidence-file-name');

    if (btnTriggerFile && fileInput) {
      btnTriggerFile.addEventListener('click', () => fileInput.click());
      
      fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
          const file = fileInput.files[0];
          fileNameSpan.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
        }
      });
    }

    const btnSave = document.getElementById('btn-save-evidence');
    if (btnSave) {
      btnSave.addEventListener('click', () => {
        const urlInput = document.getElementById('evidence-url');
        const notaInput = document.getElementById('evidence-nota');
        const statusSpan = document.getElementById('evidence-save-status');

        const url = urlInput ? urlInput.value.trim() : '';
        const nota = notaInput ? notaInput.value.trim() : '';
        const fileName = fileInput && fileInput.files.length > 0 ? fileInput.files[0].name : '';

        // Save
        Estado.guardarEvidencia(unidadId, url, nota, fileName);

        // Update status UI
        if (statusSpan) {
          statusSpan.className = 'evidence-status saved';
          statusSpan.innerHTML = '<i class="fas fa-check"></i> Guardado en este navegador';
        }
      });
    }

    // Rubric interactivity is not used since rubrics have been moved to Espacio del Evaluador.
  },

  autoSaveEvidence(unidadId) {
    const urlInput = document.getElementById('evidence-url');
    const notaInput = document.getElementById('evidence-nota');
    const fileInput = document.getElementById('evidence-file');

    const url = urlInput ? urlInput.value.trim() : '';
    const nota = notaInput ? notaInput.value.trim() : '';
    const fileName = fileInput && fileInput.files.length > 0 ? fileInput.files[0].name : '';

    if (url || nota || fileName) {
      Estado.guardarEvidencia(unidadId, url, nota, fileName);
    } else {
      // Just mark unit as completed without evidence values
      Estado.marcarUnidadCompletada(unidadId);
    }
  }
};
