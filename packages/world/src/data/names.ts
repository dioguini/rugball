import type { Culture } from './countries';

/**
 * Nomes próprios e apelidos por cultura. Os apelidos mais comuns (que mais facilmente reproduzem o nome de um atleta
 * conhecido) foram deixados de fora de propósito; o gerador confere também uma lista de nomes proibidos.
 */
export const NAMES: Record<Culture, { first: string[]; last: string[] }> = {
  pt: { first: ['Tiago', 'Duarte', 'Vasco', 'Gonçalo', 'Martim', 'Afonso', 'Simão', 'Henrique', 'Lourenço', 'Salvador', 'Gaspar', 'Leonel', 'Telmo', 'Aurélio', 'Raul', 'Ivo', 'Fausto', 'Caetano', 'Valter', 'Joaquim', 'Bernardo', 'Rodrigo', 'Filipe', 'Mauro', 'Edgar', 'Óscar'],
    last: ['Arruda', 'Bettencourt', 'Coutinho', 'Falcão', 'Galvão', 'Medeiros', 'Quintela', 'Rebelo', 'Sarmento', 'Varela', 'Amaral', 'Barreto', 'Calado', 'Dantas', 'Esteves', 'Fontes', 'Gouveia', 'Leitão', 'Morais', 'Pacheco', 'Seixas', 'Vilela', 'Brandão', 'Cardoso', 'Figueiredo', 'Magalhães', 'Pimentel', 'Sequeira', 'Tavares', 'Valadares'] },
  br: { first: ['Thiago', 'Caio', 'Murilo', 'Davi', 'Enzo', 'Heitor', 'Igor', 'Juliano', 'Kauã', 'Leandro', 'Matheus', 'Otávio', 'Renan', 'Sandro', 'Wesley', 'Yuri', 'Danilo', 'Everton', 'Fábio', 'Gilberto', 'Ícaro', 'Lucas', 'Marcelo', 'Vinícius'],
    last: ['Albuquerque', 'Bastos', 'Cavalcanti', 'Damasceno', 'Fagundes', 'Guedes', 'Holanda', 'Leme', 'Macedo', 'Nogueira', 'Paixão', 'Queiroz', 'Rangel', 'Siqueira', 'Toledo', 'Uchoa', 'Vasconcelos', 'Xavier', 'Aragão', 'Bezerra', 'Campos', 'Diniz', 'Furtado', 'Lacerda'] },
  es: { first: ['Iñigo', 'Álvaro', 'Gonzalo', 'Íker', 'Jaime', 'Rubén', 'Óscar', 'Unai', 'Aitor', 'Borja', 'Hugo', 'Mateo', 'Rodrigo', 'Samuel', 'Tomás', 'Víctor', 'Adrián', 'Ignacio', 'Marcos', 'Pelayo', 'Xabier', 'Darío', 'Fermín', 'Lucas'],
    last: ['Arrieta', 'Benítez', 'Cuesta', 'Echevarría', 'Gallardo', 'Ibarra', 'Lozano', 'Montero', 'Navarro', 'Olmedo', 'Prieto', 'Quintana', 'Robles', 'Salcedo', 'Toledo', 'Urrutia', 'Valverde', 'Zabala', 'Aranda', 'Bermejo', 'Carrasco', 'Escudero', 'Ferrer', 'Llorente'] },
  latam: { first: ['Santiago', 'Matías', 'Joaquín', 'Facundo', 'Emiliano', 'Bruno', 'Agustín', 'Lautaro', 'Thiago', 'Nahuel', 'Ezequiel', 'Rodrigo', 'Gael', 'Iván', 'Leonardo', 'Mauricio', 'Néstor', 'Óscar', 'Ramiro', 'Sebastián', 'Tadeo', 'Valentín', 'Ulises', 'Federico'],
    last: ['Acosta', 'Barrios', 'Cabrera', 'Domínguez', 'Escobar', 'Figueroa', 'Godoy', 'Herrera', 'Ibáñez', 'Juárez', 'Ledesma', 'Medina', 'Núñez', 'Ojeda', 'Paredes', 'Quiroga', 'Ríos', 'Salinas', 'Trejo', 'Vera', 'Villalba', 'Zárate', 'Benítez', 'Cáceres'] },
  fr: { first: ['Théo', 'Hugo', 'Maxime', 'Baptiste', 'Clément', 'Arthur', 'Lucas', 'Mathis', 'Quentin', 'Romain', 'Antoine', 'Bastien', 'Corentin', 'Damien', 'Étienne', 'Florian', 'Gaëtan', 'Julien', 'Loïc', 'Nathan', 'Rémi', 'Sylvain', 'Tristan', 'Yannick'],
    last: ['Arnaud', 'Barbier', 'Carpentier', 'Delmas', 'Esnault', 'Fabre', 'Gauthier', 'Hébert', 'Jacquet', 'Lacombe', 'Marchand', 'Noël', 'Olivier', 'Perrin', 'Rolland', 'Sauvage', 'Tessier', 'Vidal', 'Bouchard', 'Charpentier', 'Duval', 'Lefort', 'Marais', 'Poulain'] },
  it: { first: ['Alessio', 'Bruno', 'Cesare', 'Dario', 'Elia', 'Fabio', 'Giulio', 'Ivan', 'Leonardo', 'Matteo', 'Nicolò', 'Ottavio', 'Pietro', 'Raffaele', 'Samuele', 'Tommaso', 'Ugo', 'Valerio', 'Andrea', 'Davide', 'Emanuele', 'Federico', 'Gabriele', 'Lorenzo'],
    last: ['Bellini', 'Caruso', 'D’Amico', 'Fabbri', 'Galli', 'Lombardi', 'Mancini', 'Neri', 'Orlando', 'Pellegrini', 'Rinaldi', 'Sala', 'Testa', 'Vitale', 'Zanetti', 'Barbieri', 'Cattaneo', 'De Santis', 'Farina', 'Gatti', 'Marchetti', 'Palumbo', 'Serra', 'Villa'] },
  de: { first: ['Jonas', 'Lukas', 'Felix', 'Niklas', 'Tobias', 'Moritz', 'Jannik', 'Florian', 'Malte', 'Henrik', 'Konstantin', 'Leon', 'Matthias', 'Philipp', 'Sebastian', 'Til', 'Vincent', 'Benedikt', 'Christoph', 'Dominik', 'Emil', 'Fabian', 'Lennart', 'Ruben'],
    last: ['Albrecht', 'Brandt', 'Dietrich', 'Engel', 'Franke', 'Graf', 'Haas', 'Jansen', 'Kühn', 'Lorenz', 'Möller', 'Nowak', 'Otto', 'Pohl', 'Ritter', 'Seidel', 'Thiel', 'Voigt', 'Winkler', 'Ziegler', 'Busch', 'Hahn', 'Keller', 'Sommer'] },
  en: { first: ['Tyler', 'Brandon', 'Cody', 'Derek', 'Ethan', 'Garrett', 'Hunter', 'Jordan', 'Kyle', 'Logan', 'Mason', 'Nolan', 'Owen', 'Preston', 'Reid', 'Shane', 'Travis', 'Wyatt', 'Zachary', 'Austin', 'Blake', 'Caleb', 'Dalton', 'Grant'],
    last: ['Abernathy', 'Bancroft', 'Calloway', 'Dempsey', 'Ellison', 'Fairbanks', 'Garrison', 'Holloway', 'Ingram', 'Jennings', 'Kendrick', 'Langston', 'Merritt', 'Northcutt', 'Pruitt', 'Ramsey', 'Sutton', 'Thornton', 'Underwood', 'Whitaker', 'Yates', 'Brewer', 'Crawford', 'Hayes'] },
  gb: { first: ['Alfie', 'Callum', 'Declan', 'Freddie', 'George', 'Harvey', 'Jack', 'Kieran', 'Lewis', 'Max', 'Oliver', 'Reece', 'Toby', 'Will', 'Archie', 'Billy', 'Charlie', 'Dominic', 'Elliot', 'Finley', 'Joe', 'Nathan', 'Rhys', 'Sam'],
    last: ['Ashworth', 'Barraclough', 'Cartwright', 'Dobson', 'Entwistle', 'Fairclough', 'Gosling', 'Hargreaves', 'Ibbotson', 'Kershaw', 'Lockwood', 'Marsden', 'Netherton', 'Ormerod', 'Pickering', 'Ramsbottom', 'Sowerby', 'Thackeray', 'Wainwright', 'Yardley', 'Bradshaw', 'Hollins', 'Pennington', 'Stanworth'] },
  sco: { first: ['Angus', 'Callum', 'Duncan', 'Euan', 'Fraser', 'Gregor', 'Hamish', 'Iain', 'Jamie', 'Kenzie', 'Lachlan', 'Malcolm', 'Niall', 'Rory', 'Ross', 'Struan', 'Alasdair', 'Blair', 'Craig', 'Finlay', 'Graeme', 'Murray', 'Scott', 'Torquil'],
    last: ['Abercrombie', 'Buchanan', 'Cochrane', 'Drummond', 'Fergusson', 'Gilchrist', 'Halliday', 'Imrie', 'Kerr', 'Lindsay', 'MacAulay', 'McCrae', 'Moffat', 'Ogilvie', 'Rennie', 'Sinclair', 'Urquhart', 'Wishart', 'Cairns', 'Dalgleish', 'Galbraith', 'Laidlaw', 'Munro', 'Strachan'] },
  wls: { first: ['Aled', 'Bryn', 'Cai', 'Dafydd', 'Emyr', 'Gethin', 'Huw', 'Iestyn', 'Llŷr', 'Morgan', 'Owain', 'Rhodri', 'Steffan', 'Tomos', 'Gruffudd', 'Ifan', 'Macsen', 'Osian', 'Rhys', 'Sion', 'Tegid', 'Elis', 'Gwion', 'Hywel'],
    last: ['Bevan', 'Griffiths', 'Howells', 'Lewis', 'Meredith', 'Parry', 'Powell', 'Pritchard', 'Rees', 'Vaughan', 'Prosser', 'Gwynne', 'Llewellyn', 'Bowen', 'Cadwaladr', 'Ellis', 'Hopkin', 'Jenkins', 'Maddox', 'Nicholas', 'Probert', 'Rowlands', 'Thomas', 'Watkins'] },
  no: { first: ['Sindre', 'Eirik', 'Håkon', 'Sondre', 'Vegard', 'Torbjørn', 'Øystein', 'Magnus', 'Aksel', 'Brage', 'Even', 'Fredrik', 'Gaute', 'Halvor', 'Jostein', 'Kristoffer', 'Leiv', 'Mathias', 'Njål', 'Ola', 'Rune', 'Sverre', 'Trygve', 'Vidar'],
    last: ['Aasland', 'Brekke', 'Dahle', 'Eide', 'Fossum', 'Grøndahl', 'Haugen', 'Isaksen', 'Kvam', 'Lien', 'Moen', 'Nygård', 'Opsahl', 'Rønning', 'Strand', 'Tveit', 'Vik', 'Ødegård', 'Berntsen', 'Helland', 'Lunde', 'Myklebust', 'Sæther', 'Tangen'] },
  sv: { first: ['Albin', 'Björn', 'Casper', 'Elias', 'Filip', 'Gustav', 'Hampus', 'Isak', 'Jesper', 'Kalle', 'Linus', 'Malte', 'Nils', 'Oskar', 'Pontus', 'Rasmus', 'Sixten', 'Tor', 'Ville', 'Axel', 'Edvin', 'Hugo', 'Melker', 'Viktor'],
    last: ['Ahlberg', 'Bergqvist', 'Dahlgren', 'Ekström', 'Forsberg', 'Granqvist', 'Hedlund', 'Isaksson', 'Jonsson', 'Lindgren', 'Malmström', 'Norberg', 'Öberg', 'Palmqvist', 'Rosén', 'Sjöberg', 'Törnqvist', 'Wallin', 'Åkesson', 'Blomqvist', 'Holmberg', 'Lundqvist', 'Nyström', 'Sandberg'] },
  da: { first: ['Anders', 'Bjarke', 'Casper', 'Emil', 'Frederik', 'Gustav', 'Jonas', 'Kasper', 'Lasse', 'Mads', 'Nikolaj', 'Oliver', 'Rasmus', 'Silas', 'Troels', 'Viggo', 'Asger', 'Christian', 'Esben', 'Halfdan', 'Mikkel', 'Sune', 'Tobias', 'Valdemar'],
    last: ['Bach', 'Dalgaard', 'Enevoldsen', 'Frederiksen', 'Gregersen', 'Holst', 'Juhl', 'Kjær', 'Lauridsen', 'Mortensen', 'Nygaard', 'Overgaard', 'Bisgaard', 'Riis', 'Skov', 'Thygesen', 'Vestergaard', 'Winther', 'Bundgaard', 'Damgaard', 'Hvid', 'Kragh', 'Lund', 'Nørgaard'] },
  fi: { first: ['Aapo', 'Eero', 'Ilkka', 'Joonas', 'Kalle', 'Lauri', 'Matias', 'Niko', 'Olli', 'Pekka', 'Rasmus', 'Sakari', 'Teemu', 'Ville', 'Aleksi', 'Eemeli', 'Henri', 'Jere', 'Juho', 'Mikko', 'Otto', 'Riku', 'Tuomas', 'Veeti'],
    last: ['Aaltonen', 'Heikkilä', 'Hiltunen', 'Järvinen', 'Kallio', 'Koskinen', 'Laaksonen', 'Lehtinen', 'Mäkelä', 'Niemi', 'Ojala', 'Peltonen', 'Rantanen', 'Salminen', 'Tuominen', 'Virtanen', 'Ahonen', 'Hakala', 'Jokinen', 'Karjalainen', 'Lindroos', 'Manninen', 'Nurmi', 'Saarinen'] },
};

/** Nomes completos de atletas reais conhecidos que nunca podem ser gerados (lista a alargar). */
export const FORBIDDEN_NAMES = new Set<string>([
  'Bruno Fernandes', 'Rui Costa', 'Lucas Moura', 'Hugo Lloris', 'Mikko Koivu', 'Teemu Pukki', 'Leon Goretzka', 'Felix Magath',
  'Leonardo Bonucci', 'Andrea Pirlo', 'Matteo Darmian', 'Joe Hart', 'Lewis Holtby', 'Callum Wilson', 'Jack Grealish', 'Owen Farrell',
  'Finn Russell', 'Stuart Hogg', 'Rhys Webb', 'Lucas Hernández', 'Thiago Silva', 'Matías Vecino', 'Federico Valverde', 'Iker Muniain',
]);
