
import { Question } from '../types';

export const ALL_QUESTIONS: Question[] = [
  // =================================================================
  // Section 1.1: STP
  // =================================================================
  {
    id: 'STP001',
    section: '1',
    subsection: '1.1',
    difficulty: 'easy',
    tags: ['stp', 'conceptual'],
    question_es: '¿Cuál es el propósito principal del Protocolo Spanning Tree (STP) en una red conmutada?',
    question_nl: 'Wat is het hoofddoel van het Spanning Tree Protocol (STP) in een geschakeld netwerk?',
    options: [
      { label: 'A', text_es: 'Aumentar el ancho de banda mediante la agregación de enlaces.', text_nl: 'Bandbreedte verhogen door links te aggregeren.' },
      { label: 'B', text_es: 'Prevenir bucles de Capa 2 en topologías redundantes.', text_nl: 'Laag 2-lussen in redundante topologieën voorkomen.' },
      { label: 'C', text_es: 'Proporcionar enrutamiento entre diferentes VLANs.', text_nl: 'Routering tussen verschillende VLANs voorzien.' },
      { label: 'D', text_es: 'Asegurar los puertos del switch contra accesos no autorizados.', text_nl: 'Switchpoorten beveiligen tegen ongeautoriseerde toegang.' },
    ],
    correct_option: 'B',
    explanation_es: 'STP (IEEE 802.1d) previene los bucles de conmutación en redes con enlaces redundantes bloqueando lógicamente los caminos redundantes, asegurando una única ruta activa entre dos puntos de la red.',
    explanation_nl: 'STP (IEEE 802.1d) voorkomt switching-lussen in netwerken met redundante links door logisch redundante paden te blokkeren, waardoor er slechts één actief pad is tussen twee punten in het netwerk.',
    refs: 'Fout-tolerantie in de switching infrastructuur - Spanning Tree Protocol.pptx'
  },
  {
    id: 'STP002',
    section: '1',
    subsection: '1.1',
    difficulty: 'medium',
    tags: ['stp', 'root bridge', 'election'],
    question_es: '¿Qué switch se convierte en el Root Bridge en un proceso de elección de STP si todas las prioridades son las mismas?',
    question_nl: 'Welke switch wordt de Root Bridge in een STP-verkiezingsproces als alle prioriteiten gelijk zijn?',
    options: [
      { label: 'A', text_es: 'El switch con la dirección IP más alta.', text_nl: 'De switch met het hoogste IP-adres.' },
      { label: 'B', text_es: 'El switch con la dirección MAC más alta.', text_nl: 'De switch met het hoogste MAC-adres.' },
      { label: 'C', text_es: 'El switch con la dirección MAC más baja.', text_nl: 'De switch met het laagste MAC-adres.' },
      { label: 'D', text_es: 'El switch configurado más recientemente.', text_nl: 'De meest recent geconfigureerde switch.' },
    ],
    correct_option: 'C',
    explanation_es: 'La elección del Root Bridge se basa en el Bridge ID (BID), que es una combinación de la prioridad del bridge y la dirección MAC. Si las prioridades son iguales, el switch con la dirección MAC más baja tiene el BID más bajo y se convierte en el Root Bridge.',
    explanation_nl: 'De Root Bridge-verkiezing is gebaseerd op de Bridge ID (BID), een combinatie van de bridge-prioriteit en het MAC-adres. Als de prioriteiten gelijk zijn, heeft de switch met het laagste MAC-adres de laagste BID en wordt deze de Root Bridge.',
    refs: 'Fout-tolerantie in de switching infrastructuur - Spanning Tree Protocol.pptx'
  },
   {
    id: 'STP003',
    section: '1',
    subsection: '1.1',
    difficulty: 'hard',
    tags: ['stp', 'portfast', 'bpdu guard', 'design'],
    question_es: '¿Por qué es una buena práctica habilitar BPDU Guard en todos los puertos con PortFast habilitado?',
    question_nl: 'Waarom is het een "best practice" om BPDU Guard in te schakelen op alle poorten waarop PortFast is ingeschakeld?',
    options: [
      { label: 'A', text_es: 'Para acelerar la convergencia de STP en esos puertos.', text_nl: 'Om de STP-convergentie op die poorten te versnellen.' },
      { label: 'B', text_es: 'Para permitir que múltiples VLANs usen el puerto.', text_nl: 'Om meerdere VLANs toe te staan de poort te gebruiken.' },
      { label: 'C', text_es: 'Para prevenir bucles accidentales si un switch se conecta a ese puerto.', text_nl: 'Om onbedoelde lussen te voorkomen als een switch op die poort wordt aangesloten.' },
      { label: 'D', text_es: 'Para filtrar BPDUs de switches no autorizados.', text_nl: 'Om BPDUs van niet-geautoriseerde switches te filteren.' },
    ],
    correct_option: 'C',
    explanation_es: 'PortFast pone un puerto en estado de reenvío inmediatamente, saltándose los estados de escucha/aprendizaje. Si un switch se conecta a este puerto, podría crear un bucle. BPDU Guard protege contra esto poniendo el puerto en estado de error-disabled si recibe una BPDU.',
    explanation_nl: 'PortFast brengt een poort onmiddellijk in de forwarding-status, waarbij de listening/learning-statussen worden overgeslagen. Als een switch op deze poort wordt aangesloten, kan dit een lus creëren. BPDU Guard beschermt hiertegen door de poort in een error-disabled-status te plaatsen als er een BPDU wordt ontvangen.',
    refs: 'Spanning Tree Protocol - PVST+ configuratie op Cisco Catalyst switchen.pptx'
  },
  {
    id: 'STP004',
    section: '1',
    subsection: '1.1',
    difficulty: 'medium',
    tags: ['stp', 'port states'],
    question_es: 'En STP (802.1d), ¿cuál es el estado de puerto que puede recibir y procesar BPDUs pero no puede aprender direcciones MAC ni reenviar tramas de datos?',
    question_nl: 'In STP (802.1d), welke poortstatus kan BPDUs ontvangen en verwerken, maar kan geen MAC-adressen leren of dataframes doorsturen?',
    options: [
      { label: 'A', text_es: 'Blocking', text_nl: 'Blocking' },
      { label: 'B', text_es: 'Listening', text_nl: 'Listening' },
      { label: 'C', text_es: 'Learning', text_nl: 'Learning' },
      { label: 'D', text_es: 'Forwarding', text_nl: 'Forwarding' },
    ],
    correct_option: 'B',
    explanation_es: 'El estado de "Listening" es el primero después de "Blocking" en el que el puerto participa activamente en STP. Escucha BPDUs para determinar su rol (Root, Designated), pero aún no aprende MACs ni reenvía datos para evitar bucles temporales durante la convergencia.',
    explanation_nl: 'De "Listening"-status is de eerste staat na "Blocking" waarin de poort actief deelneemt aan STP. Het luistert naar BPDUs om zijn rol te bepalen (Root, Designated), maar leert nog geen MACs en stuurt geen data door om tijdelijke lussen tijdens convergentie te voorkomen.',
  },
  {
    id: 'STP005',
    section: '1',
    subsection: '1.1',
    difficulty: 'hard',
    tags: ['rstp', 'convergence'],
    question_es: '¿Cuál es una mejora clave de Rapid PVST+ (RSTP) sobre el STP tradicional (802.1d)?',
    question_nl: 'Wat is een belangrijke verbetering van Rapid PVST+ (RSTP) ten opzichte van het traditionele STP (802.1d)?',
    options: [
      { label: 'A', text_es: 'Usa una dirección MAC más baja para la elección del Root Bridge.', text_nl: 'Het gebruikt een lager MAC-adres voor de Root Bridge-verkiezing.' },
      { label: 'B', text_es: 'Elimina la necesidad de un Root Bridge.', text_nl: 'Het elimineert de noodzaak voor een Root Bridge.' },
      { label: 'C', text_es: 'Reduce significativamente el tiempo de convergencia al eliminar los temporizadores de Forward Delay.', text_nl: 'Het vermindert de convergentietijd aanzienlijk door de Forward Delay-timers te elimineren.' },
      { label: 'D', text_es: 'Solo funciona en enlaces troncales (trunks).', text_nl: 'Het werkt alleen op trunk links.' },
    ],
    correct_option: 'C',
    explanation_es: 'RSTP (802.1w) mejora drásticamente los tiempos de convergencia. En lugar de depender de temporizadores fijos como Forward Delay (15s) y Max Age (20s), RSTP utiliza un mecanismo de propuesta/acuerdo (proposal/agreement) para transiciones rápidas al estado de reenvío.',
    explanation_nl: 'RSTP (802.1w) verbetert de convergentietijden drastisch. In plaats van te vertrouwen op vaste timers zoals Forward Delay (15s) en Max Age (20s), gebruikt RSTP een voorstel/overeenkomst (proposal/agreement) mechanisme voor snelle overgangen naar de forwarding-status.',
  },
  // =================================================================
  // Section 1.2: Link Aggregation
  // =================================================================
  {
    id: 'LA001',
    section: '1',
    subsection: '1.2',
    difficulty: 'medium',
    tags: ['etherchannel', 'lacp', 'pagp'],
    question_es: '¿Cuál es la principal diferencia entre LACP y PAgP?',
    question_nl: 'Wat is het belangrijkste verschil tussen LACP en PAgP?',
    options: [
      { label: 'A', text_es: 'LACP es propietario de Cisco, mientras que PAgP es un estándar abierto.', text_nl: 'LACP is eigendom van Cisco, terwijl PAgP een open standaard is.' },
      { label: 'B', text_es: 'LACP es un estándar IEEE (802.3ad), mientras que PAgP es propietario de Cisco.', text_nl: 'LACP is een IEEE-standaard (802.3ad), terwijl PAgP eigendom van Cisco is.' },
      { label: 'C', text_es: 'LACP solo soporta hasta 4 enlaces, mientras que PAgP soporta 8.', text_nl: 'LACP ondersteunt slechts tot 4 links, terwijl PAgP er 8 ondersteunt.' },
      { label: 'D', text_es: 'PAgP no soporta balanceo de carga.', text_nl: 'PAgP ondersteunt geen load balancing.' },
    ],
    correct_option: 'B',
    explanation_es: 'LACP (Link Aggregation Control Protocol) es un estándar abierto definido en IEEE 802.3ad, lo que permite la interoperabilidad entre equipos de diferentes fabricantes. PAgP (Port Aggregation Protocol) es un protocolo propietario desarrollado por Cisco.',
    explanation_nl: 'LACP (Link Aggregation Control Protocol) is een open standaard gedefinieerd in IEEE 802.3ad, wat interoperabiliteit tussen apparatuur van verschillende fabrikanten mogelijk maakt. PAgP (Port Aggregation Protocol) is een eigen protocol ontwikkeld door Cisco.',
    refs: 'Link Aggregation - Etherchannel.pptx'
  },
  {
    id: 'LA002',
    section: '1',
    subsection: '1.2',
    difficulty: 'medium',
    tags: ['etherchannel', 'lacp', 'configuration'],
    question_es: 'Un ingeniero configura un EtherChannel LACP entre dos switches. ¿Qué combinación de modos permitirá que el enlace se forme correctamente?',
    question_nl: 'Een ingenieur configureert een LACP EtherChannel tussen twee switches. Welke combinatie van modi zal ervoor zorgen dat de link correct wordt gevormd?',
    options: [
      { label: 'A', text_es: 'Un lado en "Active" y el otro en "Passive".', text_nl: 'Eén kant op "Active" en de andere op "Passive".' },
      { label: 'B', text_es: 'Ambos lados en "Passive".', text_nl: 'Beide kanten op "Passive".' },
      { label: 'C', text_es: 'Un lado en "Desirable" y el otro en "Auto".', text_nl: 'Eén kant op "Desirable" en de andere op "Auto".' },
      { label: 'D', text_es: 'Un lado en "Active" y el otro en "Auto".', text_nl: 'Eén kant op "Active" en de andere op "Auto".' },
    ],
    correct_option: 'A',
    explanation_es: 'Para LACP, el EtherChannel se forma si al menos un lado está en modo "Active" (inicia activamente la negociación). Las combinaciones válidas son Active-Active y Active-Passive. La combinación Passive-Passive no funciona porque ningún lado iniciará la negociación.',
    explanation_nl: 'Voor LACP wordt de EtherChannel gevormd als ten minste één kant in de "Active"-modus staat (actief de onderhandeling initieert). Geldige combinaties zijn Active-Active en Active-Passive. De Passive-Passive combinatie werkt niet omdat geen van beide kanten de onderhandeling zal starten.',
  },
  {
    id: 'LA003',
    section: '1',
    subsection: '1.2',
    difficulty: 'hard',
    tags: ['etherchannel', 'troubleshooting'],
    question_es: 'Un EtherChannel entre dos switches no se forma. Todas las interfaces tienen la misma velocidad y dúplex. ¿Cuál de las siguientes es una causa probable del problema?',
    question_nl: 'Een EtherChannel tussen twee switches komt niet tot stand. Alle interfaces hebben dezelfde snelheid en duplex. Wat is een waarschijnlijke oorzaak van het probleem?',
    options: [
      { label: 'A', text_es: 'Las interfaces están en diferentes VLANs nativas.', text_nl: 'De interfaces bevinden zich in verschillende native VLANs.' },
      { label: 'B', text_es: 'PortFast está habilitado en las interfaces.', text_nl: 'PortFast is ingeschakeld op de interfaces.' },
      { label: 'C', text_es: 'Las interfaces tienen diferentes descripciones.', text_nl: 'De interfaces hebben verschillende beschrijvingen.' },
      { label: 'D', text_es: 'STP está bloqueando uno de los puertos.', text_nl: 'STP blokkeert een van de poorten.' },
    ],
    correct_option: 'A',
    explanation_es: 'Para que un EtherChannel se forme, todos los puertos miembros deben tener una configuración consistente. Esto incluye velocidad, dúplex, modo de switchport (acceso o troncal), VLAN de acceso (si es acceso) y VLAN nativa (si es troncal). Una VLAN nativa no coincidente es una causa común de fallo.',
    explanation_nl: 'Om een EtherChannel te vormen, moeten alle lidpoorten een consistente configuratie hebben. Dit omvat snelheid, duplex, switchport-modus (access of trunk), access VLAN (indien access) en native VLAN (indien trunk). Een niet-overeenkomende native VLAN is een veelvoorkomende oorzaak van mislukking.',
  },
  // =================================================================
  // Section 1.3: HSRP
  // =================================================================
  {
    id: 'HSRP001',
    section: '1',
    subsection: '1.3',
    difficulty: 'medium',
    tags: ['hsrp', 'fhrp', 'conceptual'],
    question_es: 'En HSRP, si el router Activo falla, ¿qué router toma su lugar?',
    question_nl: 'In HSRP, als de Actieve router uitvalt, welke router neemt dan zijn plaats in?',
    options: [
      { label: 'A', text_es: 'El router con la prioridad más baja.', text_nl: 'De router met de laagste prioriteit.' },
      { label: 'B', text_es: 'El router de Standby.', text_nl: 'De Standby router.' },
      { label: 'C', text_es: 'Un nuevo router elegido al azar.', text_nl: 'Een willekeurig gekozen nieuwe router.' },
      { label: 'D', text_es: 'El router con la dirección IP virtual.', text_nl: 'De router met het virtuele IP-adres.' },
    ],
    correct_option: 'B',
    explanation_es: 'En HSRP, un grupo de routers trabaja en conjunto. Uno es elegido como el router Activo, que maneja el tráfico. Otro es elegido como el router de Standby, que monitorea al Activo y toma su lugar inmediatamente si este falla, asegurando la redundancia.',
    explanation_nl: 'In HSRP werkt een groep routers samen. Eén wordt gekozen als de Actieve router, die het verkeer afhandelt. Een andere wordt gekozen als de Standby router, die de Actieve router controleert en onmiddellijk zijn plaats inneemt als deze uitvalt, waardoor redundantie wordt gegarandeerd.',
    refs: 'First Hop redundancy Protocols.pptx'
  },
  {
    id: 'HSRP002',
    section: '1',
    subsection: '1.3',
    difficulty: 'medium',
    tags: ['hsrp', 'preempt', 'election'],
    question_es: '¿Qué función cumple el comando `standby 1 preempt` en la configuración de HSRP?',
    question_nl: 'Welke functie vervult het `standby 1 preempt` commando in de HSRP-configuratie?',
    options: [
      { label: 'A', text_es: 'Permite que un router se convierta en Activo inmediatamente si es el único disponible.', text_nl: 'Staat een router toe om onmiddellijk Actief te worden als het de enige beschikbare is.' },
      { label: 'B', text_es: 'Aumenta la prioridad del router en 10.', text_nl: 'Verhoogt de prioriteit van de router met 10.' },
      { label: 'C', text_es: 'Permite que un router con mayor prioridad tome el rol de Activo de un router con menor prioridad que actualmente es Activo.', text_nl: 'Staat een router met een hogere prioriteit toe om de Actieve rol over te nemen van een router met een lagere prioriteit die momenteel Actief is.' },
      { label: 'D', text_es: 'Sincroniza la tabla de enrutamiento con el router de Standby.', text_nl: 'Synchroniseert de routeringstabel met de Standby router.' },
    ],
    correct_option: 'C',
    explanation_es: 'Por defecto, una vez que un router se convierte en Activo, mantiene ese rol incluso si otro router con mayor prioridad se une a la red. El comando `preempt` habilita la "preemption" (apropiación), permitiendo que un router con una prioridad HSRP superior tome forzosamente el rol de Activo.',
    explanation_nl: 'Standaard behoudt een router, eenmaal Actief geworden, die rol, zelfs als een andere router met een hogere prioriteit toetreedt tot het netwerk. Het `preempt` commando schakelt "preemption" in, waardoor een router met een hogere HSRP-prioriteit de Actieve rol met geweld kan overnemen.',
  },
  {
    id: 'HSRP003',
    section: '1',
    subsection: '1.3',
    difficulty: 'hard',
    tags: ['hsrp', 'tracking', 'troubleshooting'],
    question_es: 'Un router HSRP Activo pierde conectividad a Internet a través de su interfaz WAN, pero su interfaz LAN sigue activa. ¿Cómo se puede asegurar que el router de Standby tome el control?',
    question_nl: 'Een Actieve HSRP-router verliest internetconnectiviteit via zijn WAN-interface, maar zijn LAN-interface blijft actief. Hoe kan worden verzekerd dat de Standby-router de controle overneemt?',
    options: [
      { label: 'A', text_es: 'Habilitando `preempt` en el router de Standby.', text_nl: 'Door `preempt` in te schakelen op de Standby-router.' },
      { label: 'B', text_es: 'Configurando el seguimiento (tracking) de la interfaz WAN en el router Activo.', text_nl: 'Door het volgen (tracking) van de WAN-interface op de Actieve router te configureren.' },
      { label: 'C', text_es: 'Aumentando la prioridad del router Activo.', text_nl: 'Door de prioriteit van de Actieve router te verhogen.' },
      { label: 'D', text_es: 'HSRP lo hará automáticamente sin configuración adicional.', text_nl: 'HSRP zal dit automatisch doen zonder extra configuratie.' },
    ],
    correct_option: 'B',
    explanation_es: 'HSRP solo monitorea el estado de la interfaz donde está configurado (la LAN). Si el enlace ascendente (WAN) falla, HSRP no se entera. La función de seguimiento de interfaz (`standby X track ...`) permite monitorear otra interfaz. Si la interfaz rastreada cae, HSRP reduce la prioridad del router, provocando una conmutación por error (failover) al de Standby.',
    explanation_nl: 'HSRP bewaakt alleen de status van de interface waarop het is geconfigureerd (de LAN). Als de uplink (WAN) uitvalt, weet HSRP dit niet. De interface tracking-functie (`standby X track ...`) maakt het mogelijk om een andere interface te bewaken. Als de gevolgde interface uitvalt, verlaagt HSRP de prioriteit van de router, wat een failover naar de Standby-router veroorzaakt.',
  },
  // =================================================================
  // Section 2.1: OSPF
  // =================================================================
  {
    id: 'OSPF001',
    section: '2',
    subsection: '2.1',
    difficulty: 'medium',
    tags: ['ospf', 'dr', 'bdr', 'election'],
    question_es: 'En una red OSPF multiacceso (como Ethernet), ¿qué criterio se utiliza para elegir al Designated Router (DR) si las prioridades OSPF de todos los routers son iguales?',
    question_nl: 'In een OSPF multi-access netwerk (zoals Ethernet), welk criterium wordt gebruikt om de Designated Router (DR) te kiezen als de OSPF-prioriteiten van alle routers gelijk zijn?',
    options: [
      { label: 'A', text_es: 'La dirección MAC más baja.', text_nl: 'Het laagste MAC-adres.' },
      { label: 'B', text_es: 'La dirección IP más alta en cualquier interfaz.', text_nl: 'Het hoogste IP-adres op een willekeurige interface.' },
      { label: 'C', text_es: 'El Router ID más alto.', text_nl: 'De hoogste Router ID.' },
      { label: 'D', text_es: 'El Router ID más bajo.', text_nl: 'De laagste Router ID.' },
    ],
    correct_option: 'C',
    explanation_es: 'La elección de DR/BDR en OSPF se basa primero en la prioridad OSPF de la interfaz (valor más alto gana; 0 significa que no participa). Si hay un empate en la prioridad, el router con el Router ID más alto es elegido como DR, y el segundo más alto como BDR.',
    explanation_nl: 'De DR/BDR-verkiezing in OSPF is eerst gebaseerd op de OSPF-prioriteit van de interface (hoogste waarde wint; 0 betekent geen deelname). Bij een gelijke stand in prioriteit wordt de router met de hoogste Router ID gekozen als DR, en de op één na hoogste als BDR.',
  },
  {
    id: 'OSPF002',
    section: '2',
    subsection: '2.1',
    difficulty: 'easy',
    tags: ['ospf', 'conceptual'],
    question_es: '¿Qué representa el estado de adyacencia OSPF "FULL"?',
    question_nl: 'Wat vertegenwoordigt de OSPF-adjacentiestatus "FULL"?',
    options: [
      { label: 'A', text_es: 'Los routers han intercambiado paquetes Hello.', text_nl: 'De routers hebben Hello-pakketten uitgewisseld.' },
      { label: 'B', text_es: 'El proceso de elección de DR/BDR ha comenzado.', text_nl: 'Het DR/BDR-verkiezingsproces is begonnen.' },
      { label: 'C', text_es: 'Los routers han sincronizado sus bases de datos de estado de enlace (LSDB).', text_nl: 'De routers hebben hun link-state databases (LSDBs) gesynchroniseerd.' },
      { label: 'D', text_es: 'El router está esperando un paquete de Database Description (DBD).', text_nl: 'De router wacht op een Database Description (DBD) pakket.' },
    ],
    correct_option: 'C',
    explanation_es: 'El estado "FULL" es el estado final y deseado de una adyacencia OSPF. Indica que los dos routers han completado el intercambio de sus LSDBs, tienen una vista idéntica de la topología de la red y pueden enrutar el tráfico correctamente.',
    explanation_nl: 'De "FULL"-status is de uiteindelijke en gewenste staat van een OSPF-adjacentie. Het geeft aan dat de twee routers de uitwisseling van hun LSDBs hebben voltooid, een identiek beeld hebben van de netwerktopologie en het verkeer correct kunnen routeren.',
  },
  // =================================================================
  // Section 2.2: BGP
  // =================================================================
  {
    id: 'BGP001',
    section: '2',
    subsection: '2.2',
    difficulty: 'medium',
    tags: ['bgp', 'ebgp', 'ibgp'],
    question_es: '¿Cuál es una diferencia fundamental entre eBGP e iBGP?',
    question_nl: 'Wat is een fundamenteel verschil tussen eBGP en iBGP?',
    options: [
      { label: 'A', text_es: 'eBGP se usa entre routers en el mismo AS, iBGP entre AS diferentes.', text_nl: 'eBGP wordt gebruikt tussen routers in dezelfde AS, iBGP tussen verschillende AS\'en.' },
      { label: 'B', text_es: 'eBGP tiene una distancia administrativa de 200, iBGP tiene 20.', text_nl: 'eBGP heeft een administratieve afstand van 200, iBGP heeft 20.' },
      { label: 'C', text_es: 'eBGP tiene una distancia administrativa de 20, iBGP tiene 200.', text_nl: 'eBGP heeft een administratieve afstand van 20, iBGP heeft 200.' },
      { label: 'D', text_es: 'iBGP no comparte rutas con otros peers iBGP.', text_nl: 'iBGP deelt geen routes met andere iBGP-peers.' },
    ],
    correct_option: 'C',
    explanation_es: 'eBGP (External BGP) se usa para intercambiar rutas entre diferentes Sistemas Autónomos (AS). iBGP (Internal BGP) se usa dentro de un mismo AS. Para prevenir bucles, sus distancias administrativas por defecto son diferentes: 20 para eBGP (preferido) y 200 para iBGP.',
    explanation_nl: 'eBGP (External BGP) wordt gebruikt om routes uit te wisselen tussen verschillende Autonome Systemen (AS). iBGP (Internal BGP) wordt gebruikt binnen dezelfde AS. Om lussen te voorkomen, zijn hun standaard administratieve afstanden verschillend: 20 voor eBGP (voorkeur) en 200 voor iBGP.',
  },
  {
    id: 'BGP002',
    section: '2',
    subsection: '2.2',
    difficulty: 'hard',
    tags: ['bgp', 'attributes', 'path selection'],
    question_es: 'En el proceso de selección de la mejor ruta BGP, ¿cuál de los siguientes atributos se evalúa primero?',
    question_nl: 'In het BGP beste-pad selectieproces, welk van de volgende attributen wordt als eerste geëvalueerd?',
    options: [
      { label: 'A', text_es: 'AS-Path (el más corto)', text_nl: 'AS-Path (de kortste)' },
      { label: 'B', text_es: 'MED (el más bajo)', text_nl: 'MED (de laagste)' },
      { label: 'C', text_es: 'Local Preference (la más alta)', text_nl: 'Local Preference (de hoogste)' },
      { label: 'D', text_es: 'Next Hop (accesible)', text_nl: 'Next Hop (bereikbaar)' },
    ],
    correct_option: 'C',
    explanation_es: 'El proceso de selección de ruta de BGP es complejo y sigue un orden estricto. Después de verificar la accesibilidad del Next Hop, el atributo con mayor influencia es Local Preference. Se prefiere la ruta con el valor de Local Preference más alto. Este atributo se usa para influir en las rutas de salida de un AS.',
    explanation_nl: 'Het BGP-padselectieproces is complex en volgt een strikte volgorde. Na het controleren van de bereikbaarheid van de Next Hop, is het attribuut met de grootste invloed Local Preference. De route met de hoogste Local Preference-waarde heeft de voorkeur. Dit attribuut wordt gebruikt om uitgaande routes van een AS te beïnvloeden.',
  },
  // =================================================================
  // Section 3.1: WAN & Overlay
  // =================================================================
  {
    id: 'WAN001',
    section: '3',
    subsection: '3.1',
    difficulty: 'easy',
    tags: ['wan', 'overlay', 'conceptual'],
    question_es: '¿Qué describe mejor una red "overlay"?',
    question_nl: 'Wat beschrijft het beste een "overlay" netwerk?',
    options: [
      { label: 'A', text_es: 'Una red física construida con fibra óptica.', text_nl: 'Een fysiek netwerk gebouwd met glasvezel.' },
      { label: 'B', text_es: 'Una red virtual construida sobre otra red física existente (underlay).', text_nl: 'Een virtueel netwerk gebouwd bovenop een ander bestaand fysiek netwerk (underlay).' },
      { label: 'C', text_es: 'El núcleo de la red de un proveedor de servicios de Internet.', text_nl: 'De kern van het netwerk van een internetprovider.' },
      { label: 'D', text_es: 'Un tipo de red que no utiliza direcciones IP.', text_nl: 'Een type netwerk dat geen IP-adressen gebruikt.' },
    ],
    correct_option: 'B',
    explanation_es: 'Una red overlay es una red lógica o virtual que se crea sobre una infraestructura de red física subyacente (underlay). Ejemplos comunes incluyen túneles VPN, SD-WAN y redes como Tailscale, que usan la Internet pública como su underlay.',
    explanation_nl: 'Een overlay-netwerk is een logisch of virtueel netwerk dat is gecreëerd bovenop een onderliggende fysieke netwerkinfrastructuur (underlay). Veelvoorkomende voorbeelden zijn VPN-tunnels, SD-WAN en netwerken zoals Tailscale, die het openbare internet als hun underlay gebruiken.',
  },
  // =================================================================
  // Section 4.1: L2 Security
  // =================================================================
  {
    id: 'SEC41_001',
    section: '4',
    subsection: '4.1',
    difficulty: 'medium',
    tags: ['port security', 'l2 security', 'mitigation'],
    question_es: '¿Qué acción de violación de Port Security envía un mensaje de log y descarta el paquete, pero mantiene el puerto activo?',
    question_nl: 'Welke Port Security "violation mode" stuurt een logbericht, negeert het pakket, maar houdt de poort actief?',
    options: [
      { label: 'A', text_es: 'Shutdown', text_nl: 'Shutdown' },
      { label: 'B', text_es: 'Protect', text_nl: 'Protect' },
      { label: 'C', text_es: 'Restrict', text_nl: 'Restrict' },
      { label: 'D', text_es: 'Disable', text_nl: 'Disable' },
    ],
    correct_option: 'C',
    explanation_es: 'El modo "Restrict" descarta los paquetes con direcciones MAC de origen desconocidas, incrementa el contador de violaciones y envía un mensaje de log/SNMP trap. El puerto permanece activo. El modo "Protect" hace lo mismo pero sin enviar un log.',
    explanation_nl: 'De "Restrict" modus negeert pakketten met onbekende bron-MAC-adressen, verhoogt de violation-teller en stuurt een logbericht/SNMP-trap. De poort blijft actief. De "Protect" modus doet hetzelfde, maar zonder een log te sturen.',
    refs: 'Labo L2 security.pdf'
  },
  {
    id: 'SEC41_002',
    section: '4',
    subsection: '4.1',
    difficulty: 'easy',
    tags: ['dhcp snooping', 'l2 security'],
    question_es: '¿Cuál es el propósito principal de DHCP Snooping?',
    question_nl: 'Wat is het hoofddoel van DHCP Snooping?',
    options: [
      { label: 'A', text_es: 'Prevenir que los usuarios cambien sus direcciones IP.', text_nl: 'Voorkomen dat gebruikers hun IP-adressen wijzigen.' },
      { label: 'B', text_es: 'Bloquear servidores DHCP falsos (rogue) en la red.', text_nl: 'Blokkeren van valse (rogue) DHCP-servers op het netwerk.' },
      { label: 'C', text_es: 'Limitar el número de direcciones IP que un host puede obtener.', text_nl: 'Het aantal IP-adressen dat een host kan verkrijgen beperken.' },
      { label: 'D', text_es: 'Asignar direcciones IP estáticas a los servidores.', text_nl: 'Statische IP-adressen toewijzen aan servers.' },
    ],
    correct_option: 'B',
    explanation_es: 'DHCP Snooping es una característica de seguridad que valida los mensajes DHCP. Construye una tabla de enlaces (binding table) y filtra los mensajes DHCP de puertos no confiables para proteger contra servidores DHCP no autorizados (rogue) y ataques de inanición (starvation).',
    explanation_nl: 'DHCP Snooping is een beveiligingsfunctie die DHCP-berichten valideert. Het bouwt een binding-tabel op en filtert DHCP-berichten van niet-vertrouwde poorten om te beschermen tegen ongeautoriseerde (rogue) DHCP-servers en starvation-aanvallen.',
    refs: 'Layer 2 bedreigingen (2).pdf'
  },
  {
    id: 'SEC41_003',
    section: '4',
    subsection: '4.1',
    difficulty: 'hard',
    tags: ['dai', 'dhcp snooping', 'l2 security'],
    question_es: '¿En qué información se basa Dynamic ARP Inspection (DAI) para validar los paquetes ARP?',
    question_nl: 'Op welke informatie vertrouwt Dynamic ARP Inspection (DAI) om ARP-pakketten te valideren?',
    options: [
      { label: 'A', text_es: 'En la tabla de enrutamiento del switch.', text_nl: 'Op de routeringstabel van de switch.' },
      { label: 'B', text_es: 'En la tabla de enlaces de DHCP Snooping.', text_nl: 'Op de DHCP Snooping binding-tabel.' },
      { label: 'C', text_es: 'En una lista de control de acceso (ACL) configurada manualmente.', text_nl: 'Op een handmatig geconfigureerde access control list (ACL).' },
      { label: 'D', text_es: 'En la tabla de direcciones MAC del switch.', text_nl: 'Op de MAC-adrestabel van de switch.' },
    ],
    correct_option: 'B',
    explanation_es: 'DAI mitiga los ataques de envenenamiento de caché ARP (ARP poisoning). Funciona interceptando todas las respuestas ARP y validándolas contra la tabla de enlaces de DHCP Snooping, que contiene mapeos confiables de dirección IP a dirección MAC. Si un paquete ARP no coincide, se descarta.',
    explanation_nl: 'DAI beperkt ARP cache poisoning-aanvallen. Het werkt door alle ARP-antwoorden te onderscheppen en ze te valideren aan de hand van de DHCP Snooping binding-tabel, die betrouwbare IP-naar-MAC-adres-toewijzingen bevat. Als een ARP-pakket niet overeenkomt, wordt het weggegooid.',
  },
  // =================================================================
  // Section 4.2: Endpoint Security & Access Control
  // =================================================================
  {
    id: 'SEC42_001',
    section: '4',
    subsection: '4.2',
    difficulty: 'medium',
    tags: ['802.1x', 'nac', 'conceptual'],
    question_es: 'En el marco de 802.1X, ¿qué rol desempeña el switch de red?',
    question_nl: 'In het 802.1X-framework, welke rol speelt de netwerkswitch?',
    options: [
      { label: 'A', text_es: 'Suplicante (Supplicant)', text_nl: 'Smekeling (Supplicant)' },
      { label: 'B', text_es: 'Servidor de Autenticación (Authentication Server)', text_nl: 'Authenticatieserver (Authentication Server)' },
      { label: 'C', text_es: 'Autenticador (Authenticator)', text_nl: 'Authenticator (Authenticator)' },
      { label: 'D', text_es: 'Cliente (Client)', text_nl: 'Cliënt (Client)' },
    ],
    correct_option: 'C',
    explanation_es: '802.1X define tres roles: 1) el Suplicante (el dispositivo final que solicita acceso, como un portátil), 2) el Autenticador (el dispositivo de red que controla el acceso, como un switch o punto de acceso), y 3) el Servidor de Autenticación (que valida las credenciales, típicamente un servidor RADIUS).',
    explanation_nl: '802.1X definieert drie rollen: 1) de Supplicant (het eindapparaat dat toegang vraagt, zoals een laptop), 2) de Authenticator (het netwerkapparaat dat de toegang controleert, zoals een switch of access point), en 3) de Authentication Server (die de credentials valideert, meestal een RADIUS-server).',
  },
  // =================================================================
  // Section 5.1: Network Discovery
  // =================================================================
   {
    id: 'ND001',
    section: '5',
    subsection: '5.1',
    difficulty: 'easy',
    tags: ['cdp', 'lldp', 'discovery'],
    question_es: 'Un administrador de red necesita documentar una red con equipos Cisco y de otros fabricantes. ¿Qué protocolo de descubrimiento de Capa 2 sería el más apropiado para usar?',
    question_nl: 'Een netwerkbeheerder moet een netwerk documenteren met apparatuur van zowel Cisco als andere fabrikanten. Welk Laag 2-ontdekkingsprotocol zou het meest geschikt zijn om te gebruiken?',
    options: [
      { label: 'A', text_es: 'CDP, porque es más detallado.', text_nl: 'CDP, omdat het gedetailleerder is.' },
      { label: 'B', text_es: 'LLDP, porque es un estándar abierto.', text_nl: 'LLDP, omdat het een open standaard is.' },
      { label: 'C', text_es: 'Ambos, CDP y LLDP, deben usarse simultáneamente en todas las interfaces.', text_nl: 'Beide, CDP en LLDP, moeten tegelijkertijd op alle interfaces worden gebruikt.' },
      { label: 'D', text_es: 'Ninguno, se deben usar herramientas de escaneo de Capa 3.', text_nl: 'Geen van beide, er moeten Laag 3-scantools worden gebruikt.' },
    ],
    correct_option: 'B',
    explanation_es: 'LLDP (Link Layer Discovery Protocol, IEEE 802.1AB) es un estándar abierto y neutral del proveedor, diseñado para que los dispositivos de red anuncien su identidad y capacidades a los vecinos. Es ideal para entornos de múltiples proveedores. CDP (Cisco Discovery Protocol) es propietario de Cisco.',
    explanation_nl: 'LLDP (Link Layer Discovery Protocol, IEEE 802.1AB) is een open en leveranciersneutrale standaard, ontworpen voor netwerkapparaten om hun identiteit en mogelijkheden aan buren te adverteren. Het is ideaal voor multi-vendor omgevingen. CDP (Cisco Discovery Protocol) is eigendom van Cisco.',
    refs: 'Network Discovery.pptx.pdf'
  },
  // =================================================================
  // Section 5.2: Port Mirroring
  // =================================================================
  {
    id: 'PM001',
    section: '5',
    subsection: '5.2',
    difficulty: 'medium',
    tags: ['span', 'rspan', 'monitoring'],
    question_es: '¿Cuál es la principal diferencia entre SPAN (Local SPAN) y RSPAN (Remote SPAN)?',
    question_nl: 'Wat is het belangrijkste verschil tussen SPAN (Local SPAN) en RSPAN (Remote SPAN)?',
    options: [
      { label: 'A', text_es: 'SPAN solo copia tráfico de entrada, mientras que RSPAN copia tráfico de entrada y salida.', text_nl: 'SPAN kopieert alleen inkomend verkeer, terwijl RSPAN inkomend en uitgaand verkeer kopieert.' },
      { label: 'B', text_es: 'SPAN requiere una VLAN especial, mientras que RSPAN no.', text_nl: 'SPAN vereist een speciaal VLAN, terwijl RSPAN dat niet doet.' },
      { label: 'C', text_es: 'SPAN monitorea puertos en el mismo switch, mientras que RSPAN permite monitorear puertos en un switch diferente.', text_nl: 'SPAN bewaakt poorten op dezelfde switch, terwijl RSPAN het mogelijk maakt poorten op een andere switch te bewaken.' },
      { label: 'D', text_es: 'RSPAN es un estándar abierto, mientras que SPAN es propietario de Cisco.', text_nl: 'RSPAN is een open standaard, terwijl SPAN eigendom is van Cisco.' },
    ],
    correct_option: 'C',
    explanation_es: 'Local SPAN (Switched Port Analyzer) se usa para monitorear tráfico donde el puerto de origen y el puerto de destino están en el mismo switch. RSPAN (Remote SPAN) extiende esta capacidad, permitiendo que el tráfico de un puerto de origen en un switch se envíe a través de una VLAN RSPAN especial a un puerto de destino en otro switch.',
    explanation_nl: 'Local SPAN (Switched Port Analyzer) wordt gebruikt om verkeer te monitoren waarbij de bronpoort en de doelpoort zich op dezelfde switch bevinden. RSPAN (Remote SPAN) breidt deze mogelijkheid uit, waardoor verkeer van een bronpoort op de ene switch via een speciaal RSPAN VLAN naar een doelpoort op een andere switch kan worden gestuurd.',
  },
  // =================================================================
  // Section 5.3: Multicast
  // =================================================================
  {
    id: 'MC001',
    section: '5',
    subsection: '5.3',
    difficulty: 'easy',
    tags: ['multicast', 'igmp snooping'],
    question_es: '¿Cuál es el propósito de habilitar "IGMP Snooping" en un switch de Capa 2?',
    question_nl: 'Wat is het doel van het inschakelen van "IGMP Snooping" op een Laag 2-switch?',
    options: [
      { label: 'A', text_es: 'Permitir que el switch participe en protocolos de enrutamiento multicast.', text_nl: 'De switch laten deelnemen aan multicast-routeringsprotocollen.' },
      { label: 'B', text_es: 'Asignar direcciones IP multicast a los hosts.', text_nl: 'Multicast IP-adressen toewijzen aan hosts.' },
      { label: 'C', text_es: 'Limitar el reenvío de tráfico multicast solo a los puertos que lo han solicitado.', text_nl: 'Het doorsturen van multicast-verkeer beperken tot alleen de poorten die erom hebben gevraagd.' },
      { label: 'D', text_es: 'Encriptar el tráfico multicast.', text_nl: 'Multicast-verkeer versleutelen.' },
    ],
    correct_option: 'C',
    explanation_es: 'Por defecto, un switch de Capa 2 inunda (floods) el tráfico multicast a todos los puertos de una VLAN. IGMP Snooping permite al switch "escuchar" las conversaciones IGMP entre los hosts y los routers. De esta manera, el switch aprende qué puertos necesitan recibir qué flujos multicast y reenvía el tráfico de manera inteligente solo a esos puertos.',
    explanation_nl: 'Standaard overspoelt (floods) een Laag 2-switch multicast-verkeer naar alle poorten in een VLAN. IGMP Snooping stelt de switch in staat om IGMP-gesprekken tussen hosts en routers te "bespioneren". Op deze manier leert de switch welke poorten welke multicast-stromen moeten ontvangen en stuurt het verkeer intelligent alleen naar die poorten door.',
  }
];
