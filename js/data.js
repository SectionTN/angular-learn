/* ============================================================
   Angular Learn — data.js
   Banque de QCM par chapitre. Format :
   { q, code?, opts:[...], correct:index, explain, topic }
   ============================================================ */

window.QUIZ_DATA = {
  composants: {
    title: 'Composants & Data Binding',
    icon: '🧩',
    questions: [
      { q: "À quoi sert le décorateur <code>@Component</code> ?", opts: ["À déclarer une route", "À transformer une classe TypeScript en composant Angular", "À injecter un service", "À créer un pipe"], correct: 1, topic: "décorateur", explain: "@Component est une métadonnée qui dit à Angular « cette classe est un composant », avec son selector, son template et ses styles." },
      { q: "Que représente la propriété <code>selector</code> d'un composant ?", opts: ["Le nom du fichier", "La balise HTML qui insère le composant", "L'URL de la route", "Le nom de la classe"], correct: 1, topic: "selector", explain: "Le selector (ex: 'app-user') est la balise <app-user></app-user> qu'on utilise pour afficher le composant ailleurs." },
      { q: "Quelle syntaxe correspond à l'<strong>interpolation</strong> ?", opts: ["[value]=\"x\"", "(click)=\"f()\"", "{{ x }}", "#ref"], correct: 2, topic: "interpolation", explain: "L'interpolation {{ x }} affiche la valeur d'une propriété du composant dans le template." },
      { q: "<code>[src]=\"imageUrl\"</code> est un exemple de…", opts: ["Event binding", "Property binding", "Two-way binding", "Interpolation"], correct: 1, topic: "property-binding", explain: "Les crochets [ ] lient une propriété du DOM à une valeur du composant : property binding (sens composant → vue)." },
      { q: "<code>(click)=\"valider()\"</code> est un exemple de…", opts: ["Property binding", "Interpolation", "Event binding", "Directive"], correct: 2, topic: "event-binding", explain: "Les parenthèses ( ) écoutent un évènement du DOM et appellent une méthode : event binding (sens vue → composant)." },
      { q: "Quelle est la syntaxe du <strong>two-way binding</strong> ?", opts: ["[(ngModel)]=\"x\"", "[ngModel]=\"x\"", "(ngModel)=\"x\"", "{{ngModel}}"], correct: 0, topic: "two-way", explain: "[(ngModel)] (« banane dans une boîte ») combine property binding [ ] et event binding ( ) : la donnée circule dans les deux sens." },
      { q: "Pour utiliser <code>[(ngModel)]</code>, quel module faut-il importer ?", opts: ["CommonModule", "FormsModule", "RouterModule", "HttpClientModule"], correct: 1, topic: "two-way", explain: "ngModel vient de FormsModule. Sans cet import, [(ngModel)] provoque une erreur de template." },
      { q: "Comment un composant <strong>parent</strong> envoie-t-il une donnée à son <strong>enfant</strong> ?", opts: ["@Output", "@Input", "EventEmitter", "ActivatedRoute"], correct: 1, topic: "input-output", explain: "@Input() expose une propriété de l'enfant que le parent remplit via property binding : <app-enfant [data]=\"x\">." },
      { q: "Comment un composant <strong>enfant</strong> renvoie-t-il une donnée au <strong>parent</strong> ?", opts: ["@Input", "Via @Output + EventEmitter", "Via le selector", "Via ngOnInit"], correct: 1, topic: "input-output", explain: "@Output() avec un EventEmitter émet un évènement que le parent écoute via event binding : <app-enfant (envoi)=\"f($event)\">." },
      { q: "Dans <code>&lt;app-enfant (rep)=\"correction($event)\"&gt;</code>, que contient <code>$event</code> ?", opts: ["L'objet clic du navigateur", "La valeur émise par l'enfant via emit()", "Le composant enfant", "rien"], correct: 1, topic: "input-output", explain: "Avec @Output, $event est la valeur passée à emit() par l'enfant, pas l'évènement DOM." },
      { q: "Quel hook s'exécute une fois après l'initialisation des @Input du composant ?", opts: ["constructor", "ngOnInit", "ngOnDestroy", "ngAfterViewInit"], correct: 1, topic: "lifecycle", explain: "ngOnInit() s'exécute après que les @Input sont disponibles — c'est l'endroit idéal pour initialiser les données." },
      { q: "Quelle directive affiche un élément <strong>conditionnellement</strong> ?", opts: ["*ngFor", "*ngIf", "ngClass", "ngStyle"], correct: 1, topic: "directives", explain: "*ngIf=\"condition\" ajoute/retire l'élément du DOM selon la condition." },
      { q: "Quelle directive <strong>répète</strong> un élément pour chaque item d'une liste ?", opts: ["*ngIf", "*ngFor", "ngSwitch", "ngModel"], correct: 1, topic: "directives", explain: "*ngFor=\"let item of liste\" génère un élément par item du tableau." },
      { q: "Dans un composant standalone (Angular moderne), où déclare-t-on les dépendances du template ?", opts: ["Dans app.module.ts", "Dans le tableau imports du @Component", "Dans index.html", "Dans le constructeur"], correct: 1, topic: "standalone", explain: "Un composant standalone déclare lui-même ce qu'il utilise via imports: [FormsModule, CommonModule, ...] dans son @Component." },
    ],
  },

  routing: {
    title: 'Routing & Navigation SPA',
    icon: '🧭',
    questions: [
      { q: "Que signifie SPA ?", opts: ["Simple Page Angular", "Single Page Application", "Server Page App", "Standard Programming API"], correct: 1, topic: "spa", explain: "Single Page Application : une seule page HTML est chargée, puis le contenu change dynamiquement sans rechargement complet." },
      { q: "Quelle balise indique <strong>où</strong> afficher le composant de la route active ?", opts: ["<router-link>", "<router-outlet>", "<ng-route>", "<app-route>"], correct: 1, topic: "router-outlet", explain: "<router-outlet></router-outlet> est l'emplacement où Angular injecte le composant correspondant à l'URL." },
      { q: "Quelle directive crée un lien de navigation sans recharger la page ?", opts: ["href", "routerLink", "ngLink", "navigate"], correct: 1, topic: "routerlink", explain: "routerLink=\"/produits\" navigue côté client. Utiliser href rechargerait toute la page (on perd l'avantage SPA)." },
      { q: "Comment définit-on une liste de routes ?", opts: ["Un tableau d'objets { path, component }", "Un fichier JSON", "Une classe @Route", "Dans index.html"], correct: 0, topic: "routes", explain: "const routes: Routes = [{ path: 'produits', component: ProduitsComponent }, ...]." },
      { q: "Que fait <code>{ path: '**', component: NotFoundComponent }</code> ?", opts: ["Route par défaut au démarrage", "Route pour toute URL non trouvée (404)", "Redirection vers l'accueil", "Route avec paramètre"], correct: 1, topic: "routes", explain: "** est le wildcard : il capture toutes les URL non reconnues. À placer EN DERNIER dans le tableau." },
      { q: "Comment déclarer une route avec un <strong>paramètre dynamique</strong> ?", opts: ["path: 'produit/id'", "path: 'produit/:id'", "path: 'produit/{id}'", "path: 'produit?id'"], correct: 1, topic: "params", explain: "Les deux-points : déclarent un paramètre : path: 'produit/:id' correspond à /produit/42." },
      { q: "Quel service permet de <strong>lire</strong> les paramètres de l'URL ?", opts: ["Router", "ActivatedRoute", "HttpClient", "FormBuilder"], correct: 1, topic: "activatedroute", explain: "ActivatedRoute donne accès aux paramètres de la route active, ex: this.route.snapshot.paramMap.get('id')." },
      { q: "Pour naviguer <strong>par code</strong> (dans un .ts), on utilise…", opts: ["routerLink", "this.router.navigate(['/produits'])", "window.location", "ActivatedRoute"], correct: 1, topic: "navigation", explain: "On injecte Router et on appelle this.router.navigate(['/produits']) pour naviguer depuis le TypeScript." },
      { q: "Quel attribut met en surbrillance le lien actif ?", opts: ["activeLink", "routerLinkActive", "[active]", "ngActive"], correct: 1, topic: "routerlink", explain: "routerLinkActive=\"active\" ajoute la classe CSS 'active' au lien quand sa route est affichée." },
      { q: "Différence clé entre une SPA et un site classique ?", opts: ["La SPA est plus lente", "La SPA recharge tout le HTML à chaque clic", "La SPA change le contenu sans recharger la page", "Aucune différence"], correct: 2, topic: "spa", explain: "Dans une SPA, le routeur remplace seulement le composant dans le router-outlet ; le navigateur ne recharge pas la page entière." },
      { q: "Où importe-t-on RouterModule avec les routes dans un projet à modules ?", opts: ["RouterModule.forRoot(routes)", "RouterModule.routes()", "new Router(routes)", "import routes"], correct: 0, topic: "routes", explain: "RouterModule.forRoot(routes) configure le routeur racine de l'application." },
      { q: "Que se passe-t-il derrière <code>&lt;router-outlet&gt;</code> quand on change de route ?", opts: ["Le navigateur télécharge une nouvelle page", "Angular détruit l'ancien composant et monte le nouveau", "Rien", "Le serveur renvoie du HTML"], correct: 1, topic: "router-outlet", explain: "Angular détruit le composant courant et instancie celui de la nouvelle route, le tout côté client." },
      { q: "<code>routerLink=\"/produit/{{p.id}}\"</code> — cette syntaxe est…", opts: ["Toujours recommandée", "À éviter, préférer [routerLink]=\"['/produit', p.id]\"", "Impossible", "Réservée aux pipes"], correct: 1, topic: "navigation", explain: "Pour des paramètres dynamiques, la forme tableau [routerLink]=\"['/produit', p.id]\" est plus propre et sûre." },
    ],
  },

  forms: {
    title: 'Formulaires (Forms)',
    icon: '📝',
    questions: [
      { q: "Quelles sont les deux approches de formulaires en Angular ?", opts: ["Static / Dynamic Forms", "Template-driven / Reactive Forms", "Simple / Complex Forms", "Client / Server Forms"], correct: 1, topic: "approches", explain: "Template-driven (logique dans le HTML) et Reactive / Model-driven (logique dans la classe TS)." },
      { q: "Quelle approche est conseillée pour les formulaires <strong>simples</strong> ?", opts: ["Reactive Forms", "Template-driven Forms", "Aucune", "FormBuilder"], correct: 1, topic: "approches", explain: "Template-driven : peu de code, validateurs directement dans le template via des directives. Idéal pour le simple." },
      { q: "Quel module pour les Template-driven Forms ?", opts: ["ReactiveFormsModule", "FormsModule", "CommonModule", "HttpClientModule"], correct: 1, topic: "modules", explain: "Template-driven → FormsModule (ngModel, ngForm). Reactive → ReactiveFormsModule." },
      { q: "Quel module pour les Reactive Forms ?", opts: ["FormsModule", "ReactiveFormsModule", "RouterModule", "BrowserModule"], correct: 1, topic: "modules", explain: "Les Reactive Forms (FormGroup, FormControl) nécessitent ReactiveFormsModule." },
      { q: "Dans les Reactive Forms, quelle classe représente <strong>un seul champ</strong> ?", opts: ["FormGroup", "FormControl", "FormArray", "Validators"], correct: 1, topic: "formcontrol", explain: "FormControl pilote la valeur et l'état (valid, touched…) d'un champ unique." },
      { q: "Quelle classe regroupe plusieurs FormControl ?", opts: ["FormControl", "FormGroup", "FormBuilder", "NgForm"], correct: 1, topic: "formgroup", explain: "FormGroup est une collection de FormControl. Si un seul est invalide, tout le FormGroup est invalide." },
      { q: "Que fait <code>FormBuilder</code> ?", opts: ["Valide les données serveur", "Crée plus simplement les FormGroup/FormControl", "Affiche le formulaire", "Envoie la requête HTTP"], correct: 1, topic: "formbuilder", explain: "FormBuilder est un helper qui réduit le code répétitif : this.fb.group({ name: ['', Validators.required] })." },
      { q: "Quelle directive lie un FormGroup au <code>&lt;form&gt;</code> ?", opts: ["[formControl]", "[formGroup]", "formControlName", "ngModel"], correct: 1, topic: "directives", explain: "<form [formGroup]=\"userForm\"> lie l'instance FormGroup de la classe à l'élément <form>." },
      { q: "Quelle directive lie un champ à un FormControl <strong>dans</strong> un FormGroup ?", opts: ["[formControl]", "formControlName", "[formGroup]", "ngModel"], correct: 1, topic: "directives", explain: "formControlName=\"name\" relie un <input> au FormControl nommé 'name' du FormGroup." },
      { q: "Que vaut la propriété <code>touched</code> d'un champ ?", opts: ["true si la valeur a changé", "true si l'utilisateur a visité le champ (focus puis blur)", "true si le champ est valide", "true au démarrage"], correct: 1, topic: "états", explain: "touched = true dès que l'utilisateur a quitté le champ après l'avoir visité. (dirty = la valeur a changé.)" },
      { q: "Que vaut <code>dirty</code> ?", opts: ["true si l'utilisateur a modifié la valeur", "true si le champ a été visité", "true si invalide", "true si vide"], correct: 0, topic: "états", explain: "dirty = true quand la valeur initiale a été modifiée. Son opposé est pristine." },
      { q: "Comment ajouter le validateur « obligatoire » à un FormControl ?", opts: ["Validators.email", "Validators.required", "Validators.min", "required: true"], correct: 1, topic: "validators", explain: "new FormControl('', Validators.required) rend le champ obligatoire." },
      { q: "Comment combiner plusieurs validateurs ?", opts: ["Validators.all([...])", "Un tableau : [Validators.required, Validators.minLength(3)]", "Un seul autorisé", "Validators.merge()"], correct: 1, topic: "validators", explain: "On passe un tableau de validateurs : new FormControl('', [Validators.required, Validators.minLength(3)])." },
      { q: "En template-driven, comment récupère-t-on l'état du formulaire ?", opts: ["#userForm=\"ngForm\"", "[formGroup]", "FormControl", "this.form"], correct: 0, topic: "états", explain: "Une variable de template #userForm=\"ngForm\" expose l'état (valid, value…) pour, ex., désactiver le bouton submit." },
    ],
  },

  pipes: {
    title: 'Pipes & Transformations',
    icon: '🔧',
    questions: [
      { q: "À quoi sert un pipe en Angular ?", opts: ["À router les pages", "À transformer la donnée à afficher dans le template", "À créer un service", "À valider un formulaire"], correct: 1, topic: "définition", explain: "Un pipe transforme une donnée au moment du binding, sans modifier la valeur d'origine dans la classe." },
      { q: "Quel symbole applique un pipe ?", opts: ["&", "|", "->", "::"], correct: 1, topic: "syntaxe", explain: "La barre verticale | : {{ valeur | pipe }}." },
      { q: "Que produit <code>{{ 'hello' | uppercase }}</code> ?", opts: ["hello", "HELLO", "Hello", "erreur"], correct: 1, topic: "uppercase", explain: "uppercase met tout en majuscules → HELLO." },
      { q: "Quel pipe formate une date ?", opts: ["dateFormat", "date", "calendar", "time"], correct: 1, topic: "date", explain: "Le DatePipe : {{ maDate | date:'mediumDate' }}. Format par défaut : 'mediumDate'." },
      { q: "Comment passer un <strong>paramètre</strong> à un pipe ?", opts: ["pipe(param)", "pipe;param", "pipe:param", "pipe=param"], correct: 2, topic: "paramètres", explain: "Avec les deux-points : {{ date | date:'shortTime' }}. Plusieurs params : | pipe:p1:p2." },
      { q: "Que fait <code>{{ amount | currency:'TND' }}</code> ?", opts: ["Affiche le nombre brut", "Formate en monnaie (devise TND)", "Convertit en dollars", "Provoque une erreur"], correct: 1, topic: "currency", explain: "CurrencyPipe formate un nombre en écriture monétaire avec la devise donnée." },
      { q: "Peut-on <strong>chaîner</strong> plusieurs pipes ?", opts: ["Non, un seul autorisé", "Oui : {{ date | date | uppercase }}", "Seulement deux maximum", "Seulement avec un service"], correct: 1, topic: "chaînage", explain: "Oui, tant que les types d'entrée/sortie sont compatibles. Ils s'exécutent de gauche à droite." },
      { q: "Quel décorateur crée un pipe personnalisé ?", opts: ["@Component", "@Pipe", "@Injectable", "@Directive"], correct: 1, topic: "custom", explain: "@Pipe({ name: 'monPipe' }) au-dessus de la classe du pipe." },
      { q: "Quelle interface un pipe custom doit-il implémenter ?", opts: ["OnInit", "PipeTransform", "Transformable", "PipeInterface"], correct: 1, topic: "custom", explain: "implements PipeTransform impose la méthode transform(value, ...args)." },
      { q: "Quelle méthode contient la logique d'un pipe custom ?", opts: ["render()", "transform()", "ngOnInit()", "apply()"], correct: 1, topic: "custom", explain: "transform(value, ...args) reçoit la valeur d'entrée et retourne la valeur transformée." },
      { q: "Commande CLI pour générer un pipe ?", opts: ["ng g c pipe", "ng generate pipe exponential", "ng new pipe", "ng add pipe"], correct: 1, topic: "cli", explain: "ng generate pipe exponential (ou ng g p exponential)." },
      { q: "Quel pipe met un texte en minuscules ?", opts: ["lowercase", "downcase", "minuscule", "tolower"], correct: 0, topic: "lowercase", explain: "LowerCasePipe : {{ 'HELLO' | lowercase }} → hello." },
      { q: "Quel pipe formate un nombre en pourcentage ?", opts: ["number", "percent", "decimal", "ratio"], correct: 1, topic: "percent", explain: "PercentPipe : {{ 0.26 | percent }} → 26%." },
    ],
  },

  services: {
    title: 'Services & Injection de dépendances',
    icon: '💉',
    questions: [
      { q: "À quoi sert un service en Angular ?", opts: ["À afficher du HTML", "À regrouper une logique réutilisable / partager des données", "À router les pages", "À styliser l'app"], correct: 1, topic: "définition", explain: "Un service centralise la logique métier et les données, réutilisable par plusieurs composants." },
      { q: "Quel décorateur marque une classe comme service injectable ?", opts: ["@Service", "@Injectable", "@Component", "@NgModule"], correct: 1, topic: "injectable", explain: "@Injectable({ providedIn: 'root' }) rend le service injectable partout dans l'app." },
      { q: "Que signifie <code>providedIn: 'root'</code> ?", opts: ["Le service est local au composant", "Le service est un singleton disponible dans toute l'app", "Le service est désactivé", "Le service est privé"], correct: 1, topic: "singleton", explain: "Une seule instance (singleton) est créée et partagée dans toute l'application." },
      { q: "Comment injecte-t-on un service dans un composant ?", opts: ["Via import seulement", "Dans le constructeur : constructor(private s: MonService)", "Avec new MonService()", "Via @Input"], correct: 1, topic: "injection", explain: "L'injection de dépendances passe par le constructeur ; Angular fournit l'instance automatiquement." },
      { q: "Pourquoi NE PAS faire <code>new MonService()</code> dans un composant ?", opts: ["C'est interdit par TypeScript", "On perd le singleton et l'injection gérée par Angular", "C'est plus lent à écrire", "Aucune raison"], correct: 1, topic: "injection", explain: "Créer l'instance soi-même casse le système de DI et le partage d'une instance unique." },
      { q: "Qu'est-ce qu'un singleton ?", opts: ["Un composant unique", "Une seule instance partagée d'une classe", "Un pipe spécial", "Une route"], correct: 1, topic: "singleton", explain: "Un singleton = une seule instance vivante, partagée par tous ceux qui l'injectent → données communes." },
      { q: "Commande CLI pour générer un service ?", opts: ["ng g c service", "ng g s services/produit", "ng new service", "ng generate component"], correct: 1, topic: "cli", explain: "ng g s services/produit crée produit.service.ts et son fichier de test." },
      { q: "Qu'est-ce qu'un Observable (RxJS) ?", opts: ["Une variable simple", "Un flux de données asynchrones auquel on s'abonne", "Un composant", "Un pipe"], correct: 1, topic: "rxjs", explain: "Un Observable émet des valeurs dans le temps ; on réagit via .subscribe()." },
      { q: "Comment récupère-t-on les valeurs d'un Observable ?", opts: [".then()", ".subscribe()", ".get()", ".value"], correct: 1, topic: "rxjs", explain: "observable.subscribe(data => ...) reçoit chaque valeur émise. (Ou le pipe async dans le template.)" },
      { q: "Le service est l'endroit idéal pour…", opts: ["Le CSS", "Les appels HTTP et la logique métier", "Les routes", "Les balises HTML"], correct: 1, topic: "définition", explain: "On y place les appels HttpClient et la logique, gardant les composants légers (UI seulement)." },
      { q: "Deux composants injectent le même service 'root'. Partagent-ils les données ?", opts: ["Non, chacun a sa copie", "Oui, c'est la même instance singleton", "Seulement parent/enfant", "Jamais"], correct: 1, topic: "singleton", explain: "Avec providedIn:'root', c'est la même instance → idéal pour partager un état entre composants non liés." },
      { q: "Quel pipe permet d'afficher un Observable directement dans le template ?", opts: ["async", "observable", "subscribe", "rxjs"], correct: 0, topic: "rxjs", explain: "Le pipe async s'abonne et se désabonne automatiquement : {{ data$ | async }}." },
    ],
  },

  http: {
    title: 'HTTP, JSON-server & CRUD',
    icon: '🌐',
    questions: [
      { q: "Que signifie API REST ?", opts: ["Real State", "Representational State Transfer", "Remote Server Transfer", "Rapid Endpoint Service"], correct: 1, topic: "rest", explain: "REST = Representational State Transfer : un style d'architecture basé sur les ressources et les méthodes HTTP." },
      { q: "Quelle méthode HTTP pour <strong>lire</strong> des données ?", opts: ["POST", "GET", "PUT", "DELETE"], correct: 1, topic: "methods", explain: "GET récupère une ressource sans la modifier." },
      { q: "Quelle méthode pour <strong>créer</strong> une ressource ?", opts: ["GET", "POST", "PUT", "DELETE"], correct: 1, topic: "methods", explain: "POST envoie de nouvelles données au serveur pour créer une ressource." },
      { q: "Quelle méthode pour <strong>mettre à jour</strong> une ressource ?", opts: ["GET", "POST", "PUT", "DELETE"], correct: 2, topic: "methods", explain: "PUT modifie/remplace l'état d'une ressource existante." },
      { q: "Quelle méthode pour <strong>supprimer</strong> ?", opts: ["GET", "REMOVE", "DELETE", "POST"], correct: 2, topic: "methods", explain: "DELETE supprime la ressource ciblée par son URL (ex: /produits/3)." },
      { q: "Qu'est-ce que json-server ?", opts: ["Un framework frontend", "Un faux serveur REST basé sur un fichier db.json", "Une base SQL", "Un pipe"], correct: 1, topic: "json-server", explain: "json-server crée une vraie API REST factice à partir d'un simple db.json — parfait pour tester sans backend." },
      { q: "Commande pour démarrer json-server ?", opts: ["npm start json", "json-server --watch db.json", "ng serve db.json", "node db.json"], correct: 1, topic: "json-server", explain: "json-server --watch db.json lance l'API (par défaut sur le port 3000)." },
      { q: "Quel service Angular fait les requêtes HTTP ?", opts: ["HttpService", "HttpClient", "FetchService", "ApiClient"], correct: 1, topic: "httpclient", explain: "HttpClient (de @angular/common/http) effectue GET/POST/PUT/DELETE et retourne des Observables." },
      { q: "Que retourne <code>this.http.get(url)</code> ?", opts: ["Un tableau", "Une Promise", "Un Observable", "Du JSON brut"], correct: 2, topic: "httpclient", explain: "HttpClient retourne un Observable ; il faut .subscribe() (ou le pipe async) pour déclencher la requête." },
      { q: "Où place-t-on logiquement les appels HttpClient ?", opts: ["Dans le composant", "Dans un service injectable", "Dans index.html", "Dans le template"], correct: 1, topic: "architecture", explain: "Dans un service : le composant reste centré sur l'affichage, le service gère la communication API." },
      { q: "Pour utiliser HttpClient (app à modules), on importe…", opts: ["FormsModule", "HttpClientModule", "RouterModule", "CommonModule"], correct: 1, topic: "httpclient", explain: "HttpClientModule (ou provideHttpClient() en standalone) doit être fourni à l'application." },
      { q: "Le frontend Angular et le backend communiquent en échangeant surtout…", opts: ["Du HTML", "Du JSON", "Des images", "Du CSS"], correct: 1, topic: "rest", explain: "Les API REST échangent généralement des données au format JSON (parfois XML)." },
      { q: "Dans un CRUD, à quoi correspond le « R » ?", opts: ["Remove", "Read (lecture)", "Run", "Reset"], correct: 1, topic: "crud", explain: "CRUD = Create (POST), Read (GET), Update (PUT), Delete (DELETE)." },
    ],
  },
};
