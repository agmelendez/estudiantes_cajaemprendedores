// --- RENDEREVALUADOR.JS ---
const RenderEvaluador = {
  render(container) {
    let html = `
      <section class="evaluador-view">
        <!-- Back Button -->
        <a href="#/inicio" class="btn btn-secondary" style="margin-bottom: 20px;"><i class="fas fa-arrow-left"></i> Volver al Inicio</a>

        <!-- Header Panel -->
        <div class="unit-body-card" style="margin-bottom: 30px; border-top: 5px solid var(--ucr-dark);">
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-light); text-transform: uppercase; letter-spacing: 1px;">Área Docente / UCR</span>
          <h2 style="border: none; padding: 0; margin-top: 5px; font-size: 1.8rem; margin-bottom: 15px;">Espacio del Evaluador</h2>
          
          <p style="color: var(--text-light); line-height: 1.6; font-size: 1.02rem;">
            Este espacio está destinado exclusivamente a los facilitadores y tutores académicos de la Universidad de Costa Rica. Aquí podrá consultar y descargar las rúbricas formales de evaluación utilizadas para calificar las evidencias y entregables presentados en los portafolios de las personas participantes.
          </p>

          <div style="background-color: #fffdf5; border-left: 4px solid var(--accent-yellow); padding: 15px 20px; border-radius: var(--radius-md); font-size: 0.9rem; color: var(--ucr-dark); margin-top: 15px;">
            <strong style="display: block; margin-bottom: 5px;"><i class="fas fa-exclamation-triangle"></i> Acceso Protegido:</strong>
            Estas guías y matrices definen el estándar de calidad académica para la acreditación y otorgamiento de la microcredencial del programa. Se han retirado del flujo cotidiano del estudiante para evitar fatiga en la navegación y simplificar la declaración de avance semanal.
          </div>
        </div>

        <h3 style="color: var(--ucr-dark); margin-bottom: 20px; font-size: 1.3rem;">Matrices y Rúbricas de Evaluación</h3>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px; margin-bottom: 40px;">
          
          <!-- Rúbrica General -->
          <div class="unit-body-card" style="display: flex; flex-direction: column; justify-content: space-between; border-top: 3px solid var(--ucr-dark); padding: 25px;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: var(--text-light); background-color: #f1f5f9; padding: 3px 10px; border-radius: var(--radius-pill);">
                  <i class="fas fa-file-invoice"></i> Transversal
                </span>
              </div>
              <h4 style="font-size: 1.15rem; color: var(--ucr-dark); margin-bottom: 10px; font-family: 'Montserrat', sans-serif;">Rúbrica General de Entregables</h4>
              <p style="font-size: 0.9rem; color: var(--text-light); line-height: 1.5; margin-bottom: 20px;">
                Matriz global para calificar cualquier entregable del programa. Evalúa 4 dimensiones: Pertinencia, Uso Crítico de IA, Evidencia Verificable, y Ética/Privacidad.
              </p>
            </div>
            <a href="rubricas/rubrica-general-entregables.html" target="_blank" class="btn btn-secondary" style="width: 100%; display: flex; justify-content: center; align-items: center; gap: 8px;">
              <i class="fas fa-external-link-alt"></i> Ver Rúbrica HTML
            </a>
          </div>

          <!-- Rúbrica Toolkit 1 -->
          <div class="unit-body-card" style="display: flex; flex-direction: column; justify-content: space-between; border-top: 3px solid var(--accent-green); padding: 25px;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: white; background-color: var(--accent-green); padding: 3px 10px; border-radius: var(--radius-pill);">
                  Módulo 1
                </span>
                <span style="font-size: 0.8rem; color: var(--text-light);">Semanas 1-4</span>
              </div>
              <h4 style="font-size: 1.15rem; color: var(--ucr-dark); margin-bottom: 10px; font-family: 'Montserrat', sans-serif;">Rúbrica Toolkit 1: Pre-Operativo</h4>
              <p style="font-size: 0.9rem; color: var(--text-light); line-height: 1.5; margin-bottom: 20px;">
                Evaluación específica para la fase de validación de ideas. Revisa el análisis de tendencias, Buyer Persona, diseño y anonimización de la encuesta, y el Canvas preliminar.
              </p>
            </div>
            <a href="rubricas/rubrica-toolkit-preoperativo.html" target="_blank" class="btn btn-secondary" style="width: 100%; display: flex; justify-content: center; align-items: center; gap: 8px;">
              <i class="fas fa-external-link-alt"></i> Ver Rúbrica HTML
            </a>
          </div>

          <!-- Rúbrica Módulo I -->
          <div class="unit-body-card" style="display: flex; flex-direction: column; justify-content: space-between; border-top: 3px solid var(--ucr-blue); padding: 25px;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: white; background-color: var(--ucr-blue); padding: 3px 10px; border-radius: var(--radius-pill);">
                  Módulo 2
                </span>
                <span style="font-size: 0.8rem; color: var(--text-light);">Semanas 5-8</span>
              </div>
              <h4 style="font-size: 1.15rem; color: var(--ucr-dark); margin-bottom: 10px; font-family: 'Montserrat', sans-serif;">Rúbrica Módulo I: Diagnóstico Estratégico</h4>
              <p style="font-size: 0.9rem; color: var(--text-light); line-height: 1.5; margin-bottom: 20px;">
                Criterios de evaluación para la etapa de radiografía corporativa. Califica la seguridad en la configuración de LLMs, prompting CIFRCE, FODA dinámico, y el plan priorizado (IVU).
              </p>
            </div>
            <a href="rubricas/rubrica-modulo-diagnostico.html" target="_blank" class="btn btn-secondary" style="width: 100%; display: flex; justify-content: center; align-items: center; gap: 8px;">
              <i class="fas fa-external-link-alt"></i> Ver Rúbrica HTML
            </a>
          </div>

          <!-- Rúbrica Módulo II -->
          <div class="unit-body-card" style="display: flex; flex-direction: column; justify-content: space-between; border-top: 3px solid var(--ucr-celeste); padding: 25px;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: white; background-color: var(--ucr-celeste); padding: 3px 10px; border-radius: var(--radius-pill);">
                  Módulo 3
                </span>
                <span style="font-size: 0.8rem; color: var(--text-light);">Semanas 9-12</span>
              </div>
              <h4 style="font-size: 1.15rem; color: var(--ucr-dark); margin-bottom: 10px; font-family: 'Montserrat', sans-serif;">Rúbrica Módulo II: Automatización de Procesos</h4>
              <p style="font-size: 0.9rem; color: var(--text-light); line-height: 1.5; margin-bottom: 20px;">
                Evaluación para la etapa operativa. Revisa flujos no-code en Make, árboles de decisión en chatbots, clasificación estructurada en el CRM, y el cálculo del retorno de inversión (ROI).
              </p>
            </div>
            <a href="rubricas/rubrica-modulo-automatizacion.html" target="_blank" class="btn btn-secondary" style="width: 100%; display: flex; justify-content: center; align-items: center; gap: 8px;">
              <i class="fas fa-external-link-alt"></i> Ver Rúbrica HTML
            </a>
          </div>

          <!-- Rúbrica Módulo III -->
          <div class="unit-body-card" style="display: flex; flex-direction: column; justify-content: space-between; border-top: 3px solid var(--accent-yellow); padding: 25px;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: var(--ucr-dark); background-color: var(--accent-yellow); padding: 3px 10px; border-radius: var(--radius-pill);">
                  Módulo 4
                </span>
                <span style="font-size: 0.8rem; color: var(--text-light);">Semanas 13-16</span>
              </div>
              <h4 style="font-size: 1.15rem; color: var(--ucr-dark); margin-bottom: 10px; font-family: 'Montserrat', sans-serif;">Rúbrica Módulo III: Comercialización y Contenidos</h4>
              <p style="font-size: 0.9rem; color: var(--text-light); line-height: 1.5; margin-bottom: 20px;">
                Criterios de calidad para el cierre. Evalúa la consistencia de marca del Brand Kit, edición audiovisual con AIDA en CapCut, viabilidad financiera de proyectos, y la campaña AIDA integrada.
              </p>
            </div>
            <a href="rubricas/rubrica-modulo-comercializacion.html" target="_blank" class="btn btn-secondary" style="width: 100%; display: flex; justify-content: center; align-items: center; gap: 8px;">
              <i class="fas fa-external-link-alt"></i> Ver Rúbrica HTML
            </a>
          </div>

        </div>
      </section>
    `;
    container.innerHTML = html;
  }
};
