// Views
import { Config } from ".././Configs.js";
import { currentDateTime } from ".././tools.js";
import { Dashboard } from "../views/dashboard/dashboard.js";
import { AlertsRegisters } from "./alert/alertpage.js";
import { Notes } from "../views/binnacle/notes/NotesView.js";
import { Guards } from "../views/users/guards/guards.js";
import { Clients } from "../views/users/clients/clients.js";
import { Visits } from "../views/binnacle/visits/VisitsView.js";
import { Employees } from "../views/users/employees/employees.js";
// @ts-ignore
import { Contractors } from "../views/users/contractors/Contractors.js";
import { AssistControl } from "../views/attendance/assistcontrol/AssistControl.js";
import { Departments } from "../views/departments/Departments.js";
import { Tags } from "../views/tags/Tags.js";
import { Customers } from "../views/customers/Customers.js";
import { CustomerGroups } from "../views/customerGroups/CustomerGroups.js";
import { SuperUsers } from "../views/users/SuperUsers/SuperUsers.js";
import { Events } from "../views/binnacle/Events/EventsView.js";
import { Vehiculars } from "../views/binnacle/vehiculars/Vehiculars.js";
import { Binnacle } from "../views/binnacle/binnacle/BinnacleView.js";
import { Blacklist } from "../views/users/blacklist/blacklist.js";
import { AssistGestion } from "../views/attendance/assistgestion/AssistGestion.js";
//import { TasksTime } from "../views/assignment/tasks/taskstime/TasksTime.js";
import { Fixed } from "../views/assignment/tasks/fixed/Fixed.js";
import { Sporadic } from "../views/assignment/tasks/sporadic/Sporadic.js";
import { Procedures } from "../views/assignment/procedures/Procedures.js";
//import { Tasks } from "../views/assignment/tasks/Tasks.js";
import { Routines } from "../views/routines/routines/Routines.js";
import { RoutineRegisters } from "../views/routines/details/Details.js";
import { CredentialsView } from "../views/credentials/credentials.js";
import { Audits } from "../views/audit/audit.js";
import { Models } from "../views/facerecognition/models/Models.js";
import { Photos } from "../views/facerecognition/photos/Photos.js";
import { Accesses } from "../views/facerecognition/accesses/Accesses.js";
import { isFeatureEnabled, FEATURE_FLAG_FACE_MARCATIONS } from "../services/featureFlags.js";
import { BusinessMailSettings } from "../views/mailSettings/BusinessMailSettings.js";

export class Sidebar {
  constructor() {
      this.sidebarContainer = document.getElementById('app-sidebar');
      this.getSidebarItems = () => {
          const sidebarItems = document.querySelectorAll('.sidebar_item');
          const sidebarSubitems = document.querySelectorAll('.sidebar_subitem');
          sidebarItems.forEach((sidebarItem) => {
              sidebarItem.addEventListener('click', () => {
                  sidebarItems.forEach((sidebarItem) => sidebarItem.classList.remove('isActive'));
                  sidebarItem.classList.add('isActive');
              });
          });
          sidebarSubitems.forEach((sidebarSubitem) => {
              sidebarSubitem.addEventListener('click', () => {
                  sidebarSubitems.forEach((sidebarSubitem) => sidebarSubitem.classList.remove('isActive'));
                  sidebarSubitem.classList.add('isActive');
              });
          });
      };
  }
  render() {
      const faceMarcationsMenu = isFeatureEnabled(FEATURE_FLAG_FACE_MARCATIONS) ? `
            <div class="sidebar_item">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-face-viewfinder"></i> <div class="label">Reconocimiento Facial</div>
              </span>

              <div class="sidebar_subitems">
                <div class="sidebar_subitem" id="render-fr-guards">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-person-military-pointing"></i> <div class="label">Guardias</div>
                  </span>
                </div>

                <!-- Fotos hidden temporarily
                <div class="sidebar_subitem" id="render-fr-photos">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-images"></i> <div class="label">Fotos</div>
                  </span>
                </div>
                -->

                <div class="sidebar_subitem" id="render-fr-models">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-cube"></i> <div class="label">Modelos</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-fr-accesses">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-door-open"></i> <div class="label">Accesos</div>
                  </span>
                </div>
              </div>
            </div>
      ` : '';
      this.sidebarContainer.innerHTML = `
    <div class="app_sidebar_container">
      <div class="app_sidebar_container_menu">
        <div class="sidebar_top">
          <div class="sidebar_header"></div>

          <div class="sidebar_items" style="overflow-y:scroll; height: 100%;">
            <div class="sidebar_item">
              <span class="sidebar_item_label" id="render-alertspages">
                <i class="fa-regular fa-brake-warning"></i> <div class="label">Alertas</div>
              </span>
            </div>

            <div class="sidebar_item" id="render-customers">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-briefcase"></i> <div class="label">Empresas</div>
              </span>
            </div>

            <div class="sidebar_item" id="render-customer-groups">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-layer-group"></i> <div class="label">Grupos de Clientes</div>
              </span>
            </div>

            <div class="sidebar_item">
              <span class="sidebar_item_label">
              <i class="fa-regular fa-user"></i> <div class="label">Usuarios</div>
              </span>

              <div class="sidebar_subitems">

                <div class="sidebar_subitem" id="render-guards">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-person-military-pointing"></i> <div class="label">Guardias</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-clients">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-user-group"></i> <div class="label">Clientes</div>
                  </span>
                </div>

                <div class="sidebar_subitem">
                  <span class="sidebar_subitem_label" id="render-employees">
                    <i class="fa-regular fa-users"></i> <div class="label">Empleados</div>
                  </span>
                </div>

                <div class="sidebar_subitem">
                  <span class="sidebar_subitem_label" id="render-contractors">
                    <i class="fa-regular fa-briefcase"></i> <div class="label">Contratistas</div>
                  </span>
                </div>

                <div class="sidebar_subitem">
                  <span class="sidebar_subitem_label" id="render-blacklist">
                    <i class="fa-regular fa-exclamation-triangle"></i> <div class="label">Lista Negra</div>
                  </span>
                </div>

              </div>
            </div>

            ${faceMarcationsMenu}

            <div class="sidebar_item">
              <span class="sidebar_item_label">
              <i class="fa-regular fa-cabinet-filing"></i> <div class="label">Registros</div>
              </span>

              <div class="sidebar_subitems">
                <div class="sidebar_subitem" id="render-notes">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-notes"></i> <div class="label">Reportes</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-visits">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-user"></i> <div class="label">Visitas</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-events">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-megaphone"></i> <div class="label">Eventos</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-binnacle">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-book"></i> <div class="label">Bitácora</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-vehiculars">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-car"></i> <div class="label">Ingreso Vehicular</div>
                  </span>
                </div>
              </div>
            </div>

            <div class="sidebar_item" id="render-deparments">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-building"></i> <div class="label">Departamentos</div>
              </span>
            </div>

            <div class="sidebar_item" id="render-tags">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-tag"></i> <div class="label">Etiquetas</div>
              </span>
            </div>

            <div class="sidebar_item" id="render-superusers">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-shield"></i> <div class="label">Superusuarios</div>
              </span>
            </div>

            <div class="sidebar_item">
              <span class="sidebar_item_label">
              <i class="fa-regular fa-calendar"></i> <div class="label">Asistencia</div>
              </span>

              <div class="sidebar_subitems">

                <div class="sidebar_subitem" id="render-assistControl">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-marker"></i> <div class="label">Control</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-assistGestion">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-list-alt"></i> <div class="label">Gestión</div>
                  </span>
                </div>

              </div>
            </div>
            <div class="sidebar_item">
              <span class="sidebar_item_label">
              <i class="fa-regular fa-walkie-talkie"></i> <div class="label">Asignaciones</div>
              </span>

              <div class="sidebar_subitems">

                <div class="sidebar_subitem" id="render-tasks">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-walkie-talkie"></i> <div class="label">Consignas</div>
                  </span>
                  <div class="sidebar_subitems">
                    <div class="sidebar_subitem" id="render-fixed">
                      <span class="sidebar_subitem_label">
                        <i class="fa-regular fa-calendar-check"></i><div class="label">Fijas</div>
                      </span>
                    </div>
                    <div class="sidebar_subitem" id="render-sporadic">
                      <span class="sidebar_subitem_label">
                        <i class="fa-regular fa-clock"></i> <div class="label">Eventuales</div>
                      </span>
                  </div>
                  </div> 

                </div>

                <div class="sidebar_subitem" id="render-procedures">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-file"></i> <div class="label">Procedimientos</div>
                  </span>
                </div>

              </div>
            </div>
            
            <div class="sidebar_item">
              <span class="sidebar_item_label">
              <i class="fa-regular fa-alarm-clock"></i> <div class="label">Rutinas</div>
              </span>

              <div class="sidebar_subitems">

                <div class="sidebar_subitem" id="render-routineConfiguration">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-gear"></i> <div class="label">Configurar</div>
                  </span>
                </div>

                <div class="sidebar_subitem" id="render-routineDetails">
                  <span class="sidebar_subitem_label">
                    <i class="fa-regular fa-clipboard-list"></i> <div class="label">Registros</div>
                  </span>
                </div>

              </div>
            </div>

            <div class="sidebar_item" id="render-credentials">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-table"></i> <div class="label">Licencias</div>
              </span>
            </div>

            <div class="sidebar_item" id="render-business-mail-settings">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-envelope"></i> <div class="label">Correo de empresa</div>
              </span>
            </div>

            <div class="sidebar_item" id="render-audit">
              <span class="sidebar_item_label">
                <i class="fa-regular fa-abacus"></i> <div class="label">Reportes estadísticos</div>
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  `;
  clearTimeout(Config.timeOut);
  this.getSidebarItems();
  this.renders();
}
renders() {
    document.getElementById('render-alertspages')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = "AlertsRegisters";
      new AlertsRegisters().render();
    });
    document.getElementById('render-customers')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new Customers().render(Config.offset, Config.currentPage, "");
    });
    document.getElementById('render-customer-groups')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new CustomerGroups().render(Config.offset, Config.currentPage, "");
    });
    document.getElementById('render-guards')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Guards({ variant: 'default' }).render(Config.offset, Config.currentPage, "", 'THIS');
    });
    document.getElementById('render-clients')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Clients().render(Config.offset, Config.currentPage, "");
    });
    document.getElementById('render-employees')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Employees().render(Config.offset, Config.currentPage, "");
    });
    document.getElementById('render-contractors')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Contractors().render(Config.offset, Config.currentPage, "");
    });
    document.getElementById('render-blacklist')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Blacklist().render(Config.offset, Config.currentPage, "");
    });
    // render notes
    document.getElementById('render-notes')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Notes().render(Config.offset, Config.currentPage, "");
    });
    // render visits
    document.getElementById('render-visits')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Visits().render(Config.offset, Config.currentPage, "");
    });
    document.getElementById('render-binnacle')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new Binnacle().render(Config.offset, Config.currentPage, "");
  });
    // render AssistControl
    document.getElementById('render-assistControl')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new AssistControl().render(Config.offset, Config.currentPage, "");
    });
    // render AssistGestion
    document.getElementById('render-assistGestion')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new AssistGestion().render("", currentDateTime().date);
  });
    // render AssistControl
    document.getElementById('render-events')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Events().render(Config.offset, Config.currentPage, "", false, 0);
    });
    // render AssistControl
    document.getElementById('render-vehiculars')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new Vehiculars().render(Config.offset, Config.currentPage, "");
    });
    // render Deparments
    document.getElementById('render-deparments')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new Departments().render(Config.offset, Config.currentPage, "");
    });
    // render Superusers
    document.getElementById('render-superusers')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
        new SuperUsers().render(Config.offset, Config.currentPage, "");
    });

    document.getElementById('render-fixed')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new Fixed().render(Config.offset, Config.currentPage, "");
    });
     // render Tasks Sporadic
    document.getElementById('render-sporadic')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new Sporadic().render(Config.offset, Config.currentPage, "");
    });

    // render Procedures
    document.getElementById('render-procedures')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new Procedures().render(Config.offset, Config.currentPage, "");
    });

    document.getElementById('render-routineConfiguration')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new Routines().render(Config.offset, Config.currentPage, "");
    });

    document.getElementById('render-routineDetails')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new RoutineRegisters().render(Config.offset, Config.currentPage, "", false, "Todos");
    });

    document.getElementById('render-credentials')?.addEventListener('click', () => {
      clearTimeout(Config.timeOut);
      Config.currentScreen = null;
      new CredentialsView().render(currentDateTime().date, currentDateTime().date);
    });

    document.getElementById('render-audit')?.addEventListener('click', () => {
        clearTimeout(Config.timeOut);
        Config.currentScreen = null;
        new Audits().render(currentDateTime().date, currentDateTime().date);
    });

    document.getElementById('render-fr-guards')?.addEventListener('click', () => {
        clearTimeout(Config.timeOut);
        Config.currentScreen = null;
        new Guards({ variant: 'photos' }).render(Config.offset, Config.currentPage, "", 'THIS');
    });

    /* Fotos hidden temporarily
    document.getElementById('render-fr-photos')?.addEventListener('click', () => {
        clearTimeout(Config.timeOut);
        Config.currentScreen = null;
        new Photos().render();
    });
    */

    document.getElementById('render-fr-models')?.addEventListener('click', () => {
        clearTimeout(Config.timeOut);
        Config.currentScreen = null;
        new Models().render();
    });

    document.getElementById('render-fr-accesses')?.addEventListener('click', () => {
        clearTimeout(Config.timeOut);
        Config.currentScreen = null;
        new Accesses().render();
    });

    document.getElementById('render-tags')?.addEventListener('click', () => {
        clearTimeout(Config.timeOut);
        Config.currentScreen = null;
        new Tags().render(Config.offset, Config.currentPage, "");
    });

    document.getElementById('render-business-mail-settings')?.addEventListener('click', () => {
        clearTimeout(Config.timeOut);
        Config.currentScreen = null;
        new BusinessMailSettings().render();
    });
  }
}
// new Clients().render()
// new AssistControl().render()
// new Notes().render()
//new Employees().render();
// new Contractors().render()