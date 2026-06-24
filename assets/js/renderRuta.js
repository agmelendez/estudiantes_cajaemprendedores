// --- RENDERRUTA.JS ---
const RenderRuta = {
  render(container) {
    let html = `
      <section class="ruta-view">
        <a href="#/inicio" class="btn btn-secondary" style="margin-bottom: 20px;"><i class="fas fa-arrow-left"></i> Volver al Inicio</a>
        
        <section class="learning-path" style="padding: 3rem 1.5rem; background-color: #f4f6f9; border-radius: var(--radius-lg);">
          <div class="section-header" style="text-align: center; margin-bottom: 2.5rem;">
              <h3 style="color: var(--ucr-dark); font-size: 1.8rem; font-family: 'Montserrat', sans-serif; border: none; padding: 0; margin-bottom: 10px;">🗺️ Ruta de Aprendizaje: Caja de Herramientas de IA</h3>
              <p style="color: var(--text-light); max-width: 800px; margin: 0 auto; line-height: 1.6;">
                  La formación se divide en cuatro etapas incrementales, cada una compuesta por 4 semanas de trabajo bajo el
                  modelo <strong>70% práctico y 30% teórico</strong>.
              </p>
          </div>

          <div class="learning-path-container" style="max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center;">

            <style>
                :root {
                    --infog-green-light: #e8f5e9;
                    --infog-green-main: #1e8449;
                    --infog-blue-light: #e3f2fd;
                    --infog-blue-main: #005da4;
                    --infog-celeste-light: #e0f7fa;
                    --infog-celeste-main: #4daedb;
                    --infog-orange-light: #fff3e0;
                    --infog-orange-main: #f39c12;
                }

                .infog-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
                    gap: 20px;
                    width: 100%;
                    margin-bottom: 3rem;
                }

                .infog-module {
                    border-radius: var(--radius-md);
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .infog-module-header {
                    padding: 15px;
                    text-align: center;
                    font-weight: bold;
                    font-size: 1rem;
                    border-radius: var(--radius-sm);
                    margin-bottom: 5px;
                    font-family: 'Montserrat', sans-serif;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    box-shadow: var(--shadow-sm);
                }

                .infog-mod-1 .infog-module-header {
                    background-color: var(--infog-green-main);
                    color: white;
                }

                .infog-mod-2 .infog-module-header {
                    background-color: var(--infog-blue-main);
                    color: white;
                }

                .infog-mod-3 .infog-module-header {
                    background-color: var(--infog-celeste-main);
                    color: white;
                }

                .infog-mod-4 .infog-module-header {
                    background-color: var(--infog-orange-main);
                    color: white;
                }

                .infog-card {
                    background-color: white;
                    border: 1px solid var(--border-color);
                    border-radius: var(--radius-md);
                    padding: 12px 15px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    box-shadow: var(--shadow-sm);
                    min-height: 75px;
                    transition: var(--transition);
                }
                .infog-card:hover {
                    transform: translateY(-2px);
                    box-shadow: var(--shadow-md);
                }

                .infog-mod-1 .infog-card {
                    background-color: var(--infog-green-light);
                    border-color: #c8e6c9;
                }

                .infog-mod-2 .infog-card {
                    background-color: var(--infog-blue-light);
                    border-color: #bbdefb;
                }

                .infog-mod-3 .infog-card {
                    background-color: var(--infog-celeste-light);
                    border-color: #b2ebf2;
                }

                .infog-mod-4 .infog-card {
                    background-color: var(--infog-orange-light);
                    border-color: #ffe0b2;
                }

                .infog-icon-circle {
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    border: 1px solid rgba(0, 0, 0, 0.08);
                    font-size: 1.1rem;
                }

                .infog-card-content {
                    font-size: 0.85rem;
                    line-height: 1.3;
                    text-align: left;
                    color: var(--ucr-dark);
                }

                .infog-card-content strong {
                    display: block;
                    margin-bottom: 2px;
                    font-size: 0.88rem;
                }

                /* Sección Inferior - Ciclo RHEC */
                .rhec-section {
                    margin-top: 10px;
                    margin-bottom: 30px;
                    text-align: center;
                    width: 100%;
                }

                .rhec-title {
                    font-weight: bold;
                    font-size: 1.25rem;
                    margin-bottom: 20px;
                    color: var(--ucr-blue);
                    font-family: 'Montserrat', sans-serif;
                }

                .rhec-container {
                    position: relative;
                    width: 250px;
                    height: 250px;
                    margin: 0 auto;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .rhec-step {
                    position: absolute;
                    width: 120px;
                    height: 120px;
                    border-radius: 50%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 8px;
                    color: white;
                    font-size: 0.70rem;
                    box-sizing: border-box;
                    text-align: center;
                }

                /* Posicionamiento del Ciclo */
                .step-reto {
                    background-color: #4a90e2;
                    top: 0;
                    left: 0;
                    border-radius: 100% 0 0 0;
                    align-items: flex-end;
                    padding-right: 15px;
                }

                .step-hacer {
                    background-color: #7cb342;
                    top: 0;
                    right: 0;
                    border-radius: 0 100% 0 0;
                    align-items: flex-start;
                    padding-left: 15px;
                }

                .step-compartir {
                    background-color: #5eb5e0;
                    bottom: 0;
                    left: 0;
                    border-radius: 0 0 0 100%;
                    align-items: flex-end;
                    padding-right: 15px;
                }

                .step-entender {
                    background-color: #f39c12;
                    bottom: 0;
                    right: 0;
                    border-radius: 0 0 100% 0;
                    align-items: flex-start;
                    padding-left: 15px;
                }

                .rhec-center {
                    width: 70px;
                    height: 70px;
                    background-color: white;
                    border-radius: 50%;
                    z-index: 10;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
                }

                @media (max-width: 992px) {
                    .infog-container {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                @media (max-width: 600px) {
                    .infog-container {
                        grid-template-columns: 1fr;
                    }
                }
            </style>

            <div class="infog-container">
                <!-- MÓDULO 1 -->
                <div class="infog-module infog-mod-1">
                    <div class="infog-module-header">Módulo 1: Validar antes de invertir</div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">📈</div>
                        <div class="infog-card-content">
                            <strong>Semana 1: Tendencias</strong>
                            Google Trends e interés de mercado.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">👤</div>
                        <div class="infog-card-content">
                            <strong>Semana 2: Cliente ideal</strong>
                            Ficha de Buyer Persona y empatía.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">📋</div>
                        <div class="infog-card-content">
                            <strong>Semana 3: Encuesta</strong>
                            Diseño y privacidad de validación.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">🗺️</div>
                        <div class="infog-card-content">
                            <strong>Semana 4: Modelo de Negocio</strong>
                            Business Model Canvas con IA.
                        </div>
                    </div>
                </div>

                <!-- MÓDULO 2 -->
                <div class="infog-module infog-mod-2">
                    <div class="infog-module-header">Módulo 2: Radiografía con IA</div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">⚙️</div>
                        <div class="infog-card-content">
                            <strong>Semana 5: Primer contacto</strong>
                            Seguridad de LLMs y control de datos.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">💬</div>
                        <div class="infog-card-content">
                            <strong>Semana 6: Prompting</strong>
                            Ingeniería de prompts (CIFRCE).
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">🔍</div>
                        <div class="infog-card-content">
                            <strong>Semana 7: Diagnóstico</strong>
                            FODA dinámico y hechos vs supuestos.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">📋</div>
                        <div class="infog-card-content">
                            <strong>Semana 8: Plan de Acción</strong>
                            Priorización con Matriz IVU.
                        </div>
                    </div>
                </div>

                <!-- MÓDULO 3 -->
                <div class="infog-module infog-mod-3">
                    <div class="infog-module-header">Módulo 3: Automatización</div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">🔀</div>
                        <div class="infog-card-content">
                            <strong>Semana 9: No-Code</strong>
                            Primer flujo automático en Make.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">🤖</div>
                        <div class="infog-card-content">
                            <strong>Semana 10: Chatbots</strong>
                            Atención al cliente y árboles de decisión.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">🗄️</div>
                        <div class="infog-card-content">
                            <strong>Semana 11: Sistematización</strong>
                            CRM básico y bases de clientes.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">💰</div>
                        <div class="infog-card-content">
                            <strong>Semana 12: ROI e Integración</strong>
                            Métricas de retorno de automatización.
                        </div>
                    </div>
                </div>

                <!-- MÓDULO 4 -->
                <div class="infog-module infog-mod-4">
                    <div class="infog-module-header">Módulo 4: Comercialización</div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">🎨</div>
                        <div class="infog-card-content">
                            <strong>Semana 13: Identidad Visual</strong>
                            Kit de marca y consistencia en Canva.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">🎬</div>
                        <div class="infog-card-content">
                            <strong>Semana 14: Producción</strong>
                            Video y audio con CapCut y AIDA.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">📊</div>
                        <div class="infog-card-content">
                            <strong>Semana 15: Prefactibilidad</strong>
                            Análisis financiero y viabilidad.
                        </div>
                    </div>
                    <div class="infog-card">
                        <div class="infog-icon-circle">📣</div>
                        <div class="infog-card-content">
                            <strong>Semana 16: Campaña</strong>
                            Lanzamiento comercial AIDA.
                        </div>
                    </div>
                </div>
            </div>

            <div class="rhec-section">
                <div class="rhec-title"><i class="fas fa-sync-alt" style="margin-right: 0.5rem;"></i> El Ciclo Semanal (Metodología RHEC)</div>
                <div class="rhec-container">
                    <div class="rhec-step step-reto">
                        <strong>1. RETO (5%)</strong>
                        <span>Desafío real</span>
                    </div>
                    <div class="rhec-step step-hacer">
                        <strong>2. HACER (65%)</strong>
                        <span>Práctica pura</span>
                    </div>
                    <div class="rhec-step step-compartir">
                        <strong>4. COMPARTIR (5%)</strong>
                        <span>Reflexión</span>
                    </div>
                    <div class="rhec-step step-entender">
                        <strong>3. ENTENDER (25%)</strong>
                        <span>Teoría aplicada</span>
                    </div>
                    <div class="rhec-center">
                        <span style="font-size: 1.5rem;"><i class="fas fa-sync-alt fa-spin" style="color: var(--ucr-blue);"></i></span>
                    </div>
                </div>
            </div>

            <details class="interactive-path-summary" style="background: white; border-radius: 10px; box-shadow: var(--shadow-sm); overflow: hidden; width: 100%; max-width: 900px; border: 1px solid var(--border-color);">
                <summary class="btn btn-secondary" style="display: inline-flex; justify-content: center; align-items: center; gap: 0.5rem; margin: 1.5rem auto; width: fit-content; cursor: pointer; list-style: none; padding: 10px 20px;">
                    <i class="fas fa-plus-circle"></i> Ver detalle de los módulos y metodología
                </summary>

                <div class="path-details-content" style="padding: 2rem; text-align: left; background-color: white;">
                    <!-- MÓDULO 1 -->
                    <div class="path-module" style="margin-bottom: 2rem;">
                        <h4 style="color: var(--infog-green-main); border-bottom: 2px solid var(--infog-green-light); padding-bottom: 0.5rem; margin-bottom: 1rem; font-family: 'Montserrat', sans-serif;">
                            Módulo 1: Validar antes de invertir</h4>
                        <p class="path-focus" style="font-size: 0.95rem; color: #555; margin-bottom: 1rem;"><em>Foco: Validación y prefactibilidad del modelo de negocio antes de gastar recursos.</em></p>
                        <ul class="path-weeks" style="list-style-type: none; padding-left: 0;">
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-green-main);"></i>
                                <strong>Semana 1:</strong> Validación de idea y análisis de interés inicial del mercado con Google Trends y Exploding Topics.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-green-main);"></i>
                                <strong>Semana 2:</strong> Definición estructurada del Buyer Persona y Mapa de Empatía, contrastando supuestos con dolores reales.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-green-main);"></i>
                                <strong>Semana 3:</strong> Diseño y análisis de encuestas cuantitativas de validación primaria, resguardando la privacidad de datos.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-green-main);"></i>
                                <strong>Semana 4:</strong> Elaboración del Business Model Canvas inicial para documentar la estructura de la propuesta y costes.
                            </li>
                        </ul>
                    </div>

                    <!-- MÓDULO 2 -->
                    <div class="path-module" style="margin-bottom: 2rem;">
                        <h4 style="color: var(--infog-blue-main); border-bottom: 2px solid var(--infog-blue-light); padding-bottom: 0.5rem; margin-bottom: 1rem; font-family: 'Montserrat', sans-serif;">
                            Módulo 2: Radiografía del negocio con IA</h4>
                        <p class="path-focus" style="font-size: 0.95rem; color: #555; margin-bottom: 1rem;"><em>Foco: Diagnóstico interno, prompting seguro y plan estratégico de negocio.</em></p>
                        <ul class="path-weeks" style="list-style-type: none; padding-left: 0;">
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-blue-main);"></i>
                                <strong>Semana 5:</strong> Configuración inicial de herramientas (ChatGPT, Gemini) con políticas de privacidad estrictas.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-blue-main);"></i>
                                <strong>Semana 6:</strong> Redacción de prompts de negocio efectivos usando la metodología estructurada <strong>CIFRCE</strong>.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-blue-main);"></i>
                                <strong>Semana 7:</strong> Elaboración de un FODA dinámico guiado por IA, distinguiendo hechos de supuestos comerciales.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-blue-main);"></i>
                                <strong>Semana 8:</strong> Síntesis y plan estratégico priorizado en base a una matriz de Impacto, Viabilidad y Urgencia (IVU).
                            </li>
                        </ul>
                    </div>

                    <!-- MÓDULO 3 -->
                    <div class="path-module" style="margin-bottom: 2rem;">
                        <h4 style="color: var(--infog-celeste-main); border-bottom: 2px solid var(--infog-celeste-light); padding-bottom: 0.5rem; margin-bottom: 1rem; font-family: 'Montserrat', sans-serif;">
                            Módulo 3: Ordenar y automatizar procesos</h4>
                        <p class="path-focus" style="font-size: 0.95rem; color: #555; margin-bottom: 1rem;"><em>Foco: Eficiencia operativa, chatbots, CRM y cálculo de retorno de automatización.</em></p>
                        <ul class="path-weeks" style="list-style-type: none; padding-left: 0;">
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-celeste-main);"></i>
                                <strong>Semana 9:</strong> Introducción al no-code y configuración de un flujo automático interconectado en Make.com.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-celeste-main);"></i>
                                <strong>Semana 10:</strong> Creación de chatbots de atención inicial con árboles de decisión y derivación empática a humanos.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-celeste-main);"></i>
                                <strong>Semana 11:</strong> Sistematización y orden de contactos mediante la creación de un CRM básico en Google Sheets clasificado por IA.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-celeste-main);"></i>
                                <strong>Semana 12:</strong> Cálculo y métricas del ROI (Retorno de Inversión) en horas de tiempo ahorradas por automatizaciones.
                            </li>
                        </ul>
                    </div>

                    <!-- MÓDULO 4 -->
                    <div class="path-module" style="margin-bottom: 1.5rem;">
                        <h4 style="color: var(--infog-orange-main); border-bottom: 2px solid var(--infog-orange-light); padding-bottom: 0.5rem; margin-bottom: 1rem; font-family: 'Montserrat', sans-serif;">
                            Módulo 4: Comunicar, vender y decidir con datos</h4>
                        <p class="path-focus" style="font-size: 0.95rem; color: #555; margin-bottom: 1rem;"><em>Foco: Creación de contenido visual y de video, prefactibilidad financiera y campaña publicitaria.</em></p>
                        <ul class="path-weeks" style="list-style-type: none; padding-left: 0;">
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-orange-main);"></i>
                                <strong>Semana 13:</strong> Identidad visual consistente y set de plantillas publicitarias para redes utilizando Canva.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-orange-main);"></i>
                                <strong>Semana 14:</strong> Producción y edición de video comercial con guion AIDA y locución de voz sintética en CapCut.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-orange-main);"></i>
                                <strong>Semana 15:</strong> Modelado y análisis de viabilidad financiera (punto de equilibrio y coste) con apoyo crítico de la IA.
                            </li>
                            <li style="margin-bottom: 0.8rem; padding-left: 1.5rem; position: relative; font-size: 0.9rem;">
                                <i class="fas fa-check-circle" style="position: absolute; left: 0; top: 3px; color: var(--infog-orange-main);"></i>
                                <strong>Semana 16:</strong> Integración y estructuración de la campaña de lanzamiento final con base en la técnica de marketing AIDA.
                            </li>
                        </ul>
                    </div>

                    <p style="font-size: 0.85rem; color: #888888; font-style: italic; margin-top: 1.5rem; line-height: 1.4;">
                        ✋ <strong>Criterio Human-in-the-Loop (HITL):</strong> toda sugerencia o contenido generado por la IA en cualquiera de las 16 semanas debe pasar obligatoriamente por el filtro de su criterio y contexto empresarial antes de ser aplicado en su negocio.
                    </p>
                </div>
            </details>
          </div>
        </section>
      </section>
    `;
    container.innerHTML = html;
  }
};
