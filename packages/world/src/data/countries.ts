/**
 * Os 18 países fundadores (1990), com cidades reais: as coordenadas servem para a meteorologia.
 * pop = população da área urbana em milhares (aproximada). eurRate = unidades da moeda por euro (aproximado).
 * economy = peso económico relativo do Rugball no país (1 = Portugal).
 */
export type Culture = 'pt' | 'br' | 'es' | 'latam' | 'fr' | 'it' | 'de' | 'en' | 'gb' | 'sco' | 'wls' | 'no' | 'sv' | 'da' | 'fi';
export interface CityDef { name: string; lat: number; lon: number; pop: number; }
export interface CountryDef {
  code: string; name: string; continental: 'ERU' | 'ARC'; currency: string; eurRate: number; economy: number;
  locale: string; culture: Culture; tz: string; nationalDay: string; cities: CityDef[];
  /** Culturas secundárias (por exemplo, o francês no Canadá) e o seu peso. */
  extraCultures?: [Culture, number][];
}
const c = (name: string, lat: number, lon: number, pop: number): CityDef => ({ name, lat, lon, pop });

export const COUNTRIES: CountryDef[] = [
  { code: 'US', name: 'EUA', continental: 'ARC', currency: 'USD', eurRate: 1.1, economy: 2.4, locale: 'en-US', culture: 'en', tz: 'America/New_York', nationalDay: '07-04', cities: [
    c('New York', 40.71, -74.01, 19000), c('Los Angeles', 34.05, -118.24, 13000), c('Chicago', 41.88, -87.63, 9500), c('Houston', 29.76, -95.37, 7100),
    c('Dallas', 32.78, -96.8, 7600), c('Philadelphia', 39.95, -75.17, 6200), c('Miami', 25.76, -80.19, 6100), c('Atlanta', 33.75, -84.39, 6100),
    c('Washington', 38.91, -77.04, 6300), c('Boston', 42.36, -71.06, 4900), c('Phoenix', 33.45, -112.07, 4900), c('Seattle', 47.61, -122.33, 4000),
    c('San Francisco', 37.77, -122.42, 4600), c('Denver', 39.74, -104.99, 3000), c('Minneapolis', 44.98, -93.27, 3700), c('St. Louis', 38.63, -90.2, 2800),
    c('Portland', 45.52, -122.68, 2500), c('Kansas City', 39.1, -94.58, 2200)] },
  { code: 'CA', name: 'Canadá', continental: 'ARC', currency: 'CAD', eurRate: 1.5, economy: 1.1, locale: 'en-CA', culture: 'en', tz: 'America/Toronto', nationalDay: '07-01', extraCultures: [['fr', 0.25]], cities: [
    c('Toronto', 43.65, -79.38, 6200), c('Montréal', 45.5, -73.57, 4300), c('Vancouver', 49.28, -123.12, 2600), c('Calgary', 51.05, -114.07, 1500),
    c('Edmonton', 53.55, -113.49, 1400), c('Ottawa', 45.42, -75.7, 1400), c('Winnipeg', 49.9, -97.14, 830), c('Québec', 46.81, -71.21, 840),
    c('Hamilton', 43.26, -79.87, 780), c('Halifax', 44.65, -63.58, 440), c('Victoria', 48.43, -123.37, 400), c('Saskatoon', 52.13, -106.67, 330),
    c('Regina', 50.45, -104.62, 250), c("St. John's", 47.56, -52.71, 210)] },
  { code: 'MX', name: 'México', continental: 'ARC', currency: 'MXN', eurRate: 20, economy: 0.9, locale: 'es-MX', culture: 'latam', tz: 'America/Mexico_City', nationalDay: '09-16', cities: [
    c('Ciudad de México', 19.43, -99.13, 21800), c('Guadalajara', 20.67, -103.35, 5200), c('Monterrey', 25.69, -100.32, 5300), c('Puebla', 19.04, -98.21, 3200),
    c('Toluca', 19.29, -99.66, 2400), c('Tijuana', 32.51, -117.04, 2200), c('León', 21.12, -101.68, 1900), c('Querétaro', 20.59, -100.39, 1600),
    c('Mérida', 20.97, -89.59, 1300), c('Torreón', 25.54, -103.41, 1400), c('San Luis Potosí', 22.15, -100.98, 1200), c('Veracruz', 19.17, -96.13, 900),
    c('Culiacán', 24.81, -107.39, 1000), c('Chihuahua', 28.63, -106.07, 1000)] },
  { code: 'BR', name: 'Brasil', continental: 'ARC', currency: 'BRL', eurRate: 5.8, economy: 1.1, locale: 'pt-BR', culture: 'br', tz: 'America/Sao_Paulo', nationalDay: '09-07', cities: [
    c('São Paulo', -23.55, -46.63, 22000), c('Rio de Janeiro', -22.91, -43.17, 13500), c('Belo Horizonte', -19.92, -43.94, 6000), c('Porto Alegre', -30.03, -51.23, 4400),
    c('Brasília', -15.79, -47.88, 4800), c('Salvador', -12.97, -38.5, 4000), c('Fortaleza', -3.73, -38.53, 4100), c('Recife', -8.05, -34.88, 4000),
    c('Curitiba', -25.43, -49.27, 3700), c('Belém', -1.46, -48.5, 2500), c('Goiânia', -16.69, -49.26, 2600), c('Manaus', -3.12, -60.02, 2300),
    c('Florianópolis', -27.6, -48.55, 1200), c('Campinas', -22.91, -47.06, 3300)] },
  { code: 'AR', name: 'Argentina', continental: 'ARC', currency: 'ARS', eurRate: 1100, economy: 0.6, locale: 'es-AR', culture: 'latam', tz: 'America/Argentina/Buenos_Aires', nationalDay: '05-25', cities: [
    c('Buenos Aires', -34.6, -58.38, 15500), c('Córdoba', -31.42, -64.18, 1600), c('Rosario', -32.95, -60.65, 1300), c('Mendoza', -32.89, -68.84, 1200),
    c('La Plata', -34.92, -57.95, 900), c('San Miguel de Tucumán', -26.81, -65.22, 900), c('Mar del Plata', -38.0, -57.56, 650), c('Salta', -24.78, -65.42, 620),
    c('Santa Fe', -31.63, -60.7, 530), c('San Juan', -31.54, -68.54, 500), c('Neuquén', -38.95, -68.06, 400), c('Bahía Blanca', -38.72, -62.27, 310)] },
  { code: 'PY', name: 'Paraguai', continental: 'ARC', currency: 'PYG', eurRate: 8500, economy: 0.25, locale: 'es-PY', culture: 'latam', tz: 'America/Asuncion', nationalDay: '05-15', cities: [
    c('Asunción', -25.26, -57.58, 2300), c('Ciudad del Este', -25.51, -54.61, 700), c('Luque', -25.27, -57.49, 280), c('Encarnación', -27.33, -55.87, 130),
    c('Itauguá', -25.39, -57.35, 140), c('Caaguazú', -25.47, -56.02, 120), c('Pedro Juan Caballero', -22.55, -55.73, 120), c('Concepción', -23.41, -57.43, 80),
    c('Coronel Oviedo', -25.45, -56.44, 70), c('Villarrica', -25.78, -56.45, 60), c('Caacupé', -25.39, -57.14, 55), c('Pilar', -26.86, -58.3, 30)] },
  { code: 'PT', name: 'Portugal', continental: 'ERU', currency: 'EUR', eurRate: 1, economy: 1, locale: 'pt-PT', culture: 'pt', tz: 'Europe/Lisbon', nationalDay: '06-10', cities: [
    c('Lisboa', 38.72, -9.14, 2900), c('Porto', 41.15, -8.61, 1700), c('Braga', 41.55, -8.42, 190), c('Guimarães', 41.44, -8.29, 155),
    c('Coimbra', 40.21, -8.43, 140), c('Leiria', 39.74, -8.81, 125), c('Setúbal', 38.52, -8.89, 120), c('Funchal', 32.65, -16.91, 110),
    c('Viseu', 40.66, -7.91, 100), c('Aveiro', 40.64, -8.65, 80), c('Ponta Delgada', 37.74, -25.67, 70), c('Faro', 37.02, -7.93, 65),
    c('Évora', 38.57, -7.91, 55), c('Vila Real', 41.3, -7.74, 50)] },
  { code: 'ES', name: 'Espanha', continental: 'ERU', currency: 'EUR', eurRate: 1, economy: 2.2, locale: 'es-ES', culture: 'es', tz: 'Europe/Madrid', nationalDay: '10-12', cities: [
    c('Madrid', 40.42, -3.7, 6700), c('Barcelona', 41.39, 2.17, 5600), c('Valencia', 39.47, -0.38, 1600), c('Sevilla', 37.39, -5.98, 1500),
    c('Bilbao', 43.26, -2.93, 1000), c('Málaga', 36.72, -4.42, 1000), c('Alicante', 38.35, -0.48, 750), c('Zaragoza', 41.65, -0.89, 700),
    c('Palma', 39.57, 2.65, 650), c('Las Palmas', 28.12, -15.43, 600), c('Granada', 37.18, -3.6, 500), c('Vigo', 42.24, -8.72, 480),
    c('A Coruña', 43.36, -8.41, 420), c('Valladolid', 41.65, -4.72, 410), c('Oviedo', 43.36, -5.85, 300)] },
  { code: 'FR', name: 'França', continental: 'ERU', currency: 'EUR', eurRate: 1, economy: 2.2, locale: 'fr-FR', culture: 'fr', tz: 'Europe/Paris', nationalDay: '07-14', cities: [
    c('Paris', 48.86, 2.35, 12000), c('Lyon', 45.76, 4.84, 2300), c('Marseille', 43.3, 5.37, 1800), c('Lille', 50.63, 3.06, 1500),
    c('Toulouse', 43.6, 1.44, 1400), c('Bordeaux', 44.84, -0.58, 1300), c('Nantes', 47.22, -1.55, 1000), c('Nice', 43.7, 7.27, 1000),
    c('Strasbourg', 48.57, 7.75, 800), c('Montpellier', 43.61, 3.88, 800), c('Rennes', 48.11, -1.68, 750), c('Grenoble', 45.19, 5.72, 700),
    c('Clermont-Ferrand', 45.78, 3.08, 500), c('Brest', 48.39, -4.49, 320)] },
  { code: 'IT', name: 'Itália', continental: 'ERU', currency: 'EUR', eurRate: 1, economy: 2.0, locale: 'it-IT', culture: 'it', tz: 'Europe/Rome', nationalDay: '06-02', cities: [
    c('Roma', 41.9, 12.5, 4300), c('Milano', 45.46, 9.19, 4300), c('Napoli', 40.85, 14.27, 3100), c('Torino', 45.07, 7.69, 2200),
    c('Palermo', 38.12, 13.36, 1200), c('Bari', 41.12, 16.87, 1200), c('Catania', 37.5, 15.09, 1100), c('Bologna', 44.49, 11.34, 1000),
    c('Firenze', 43.77, 11.26, 1000), c('Venezia', 45.44, 12.32, 850), c('Genova', 44.41, 8.93, 820), c('Verona', 45.44, 10.99, 700),
    c('Cagliari', 39.22, 9.12, 420), c('Trieste', 45.65, 13.78, 230)] },
  { code: 'DE', name: 'Alemanha', continental: 'ERU', currency: 'EUR', eurRate: 1, economy: 2.6, locale: 'de-DE', culture: 'de', tz: 'Europe/Berlin', nationalDay: '10-03', cities: [
    c('Berlin', 52.52, 13.4, 4500), c('Hamburg', 53.55, 9.99, 3300), c('München', 48.14, 11.58, 2900), c('Stuttgart', 48.78, 9.18, 2700),
    c('Frankfurt am Main', 50.11, 8.68, 2300), c('Köln', 50.94, 6.96, 2100), c('Düsseldorf', 51.23, 6.78, 1500), c('Dortmund', 51.51, 7.47, 1500),
    c('Bremen', 53.08, 8.8, 1300), c('Hannover', 52.37, 9.73, 1300), c('Nürnberg', 49.45, 11.08, 1300), c('Leipzig', 51.34, 12.37, 1000),
    c('Dresden', 51.05, 13.74, 800), c('Kiel', 54.32, 10.12, 330)] },
  { code: 'FI', name: 'Finlândia', continental: 'ERU', currency: 'EUR', eurRate: 1, economy: 0.6, locale: 'fi-FI', culture: 'fi', tz: 'Europe/Helsinki', nationalDay: '12-06', cities: [
    c('Helsinki', 60.17, 24.94, 1500), c('Tampere', 61.5, 23.76, 400), c('Turku', 60.45, 22.27, 330), c('Espoo', 60.21, 24.66, 300),
    c('Oulu', 65.01, 25.47, 250), c('Lahti', 60.98, 25.66, 200), c('Jyväskylä', 62.24, 25.75, 190), c('Kuopio', 62.89, 27.68, 140),
    c('Pori', 61.48, 21.8, 140), c('Joensuu', 62.6, 29.76, 115), c('Vaasa', 63.1, 21.62, 110), c('Rovaniemi', 66.5, 25.73, 65)] },
  { code: 'GB-ENG', name: 'Inglaterra', continental: 'ERU', currency: 'GBP', eurRate: 0.85, economy: 2.8, locale: 'en-GB', culture: 'gb', tz: 'Europe/London', nationalDay: '04-23', cities: [
    c('London', 51.51, -0.13, 9600), c('Birmingham', 52.49, -1.89, 2900), c('Manchester', 53.48, -2.24, 2800), c('Leeds', 53.8, -1.55, 1900),
    c('Liverpool', 53.41, -2.98, 1500), c('Sheffield', 53.38, -1.47, 1400), c('Newcastle upon Tyne', 54.98, -1.62, 1100), c('Southampton', 50.91, -1.4, 850),
    c('Nottingham', 52.95, -1.15, 800), c('Bristol', 51.45, -2.59, 700), c('Brighton', 50.82, -0.14, 600), c('Leicester', 52.64, -1.13, 550),
    c('Norwich', 52.63, 1.3, 300), c('Plymouth', 50.38, -4.14, 270), c('York', 53.96, -1.08, 210)] },
  { code: 'GB-SCT', name: 'Escócia', continental: 'ERU', currency: 'GBP', eurRate: 0.85, economy: 0.7, locale: 'en-GB', culture: 'sco', tz: 'Europe/London', nationalDay: '11-30', cities: [
    c('Glasgow', 55.86, -4.25, 1800), c('Edinburgh', 55.95, -3.19, 900), c('Aberdeen', 57.15, -2.09, 230), c('Dundee', 56.46, -2.97, 150),
    c('Paisley', 55.85, -4.42, 77), c('Inverness', 57.48, -4.22, 70), c('Perth', 56.4, -3.43, 50), c('Kilmarnock', 55.61, -4.5, 46),
    c('Ayr', 55.46, -4.63, 46), c('Stirling', 56.12, -3.94, 40), c('Falkirk', 56.0, -3.78, 35), c('Dumfries', 55.07, -3.61, 33)] },
  { code: 'GB-WLS', name: 'País de Gales', continental: 'ERU', currency: 'GBP', eurRate: 0.85, economy: 0.45, locale: 'en-GB', culture: 'wls', tz: 'Europe/London', nationalDay: '03-01', cities: [
    c('Cardiff', 51.48, -3.18, 480), c('Swansea', 51.62, -3.94, 300), c('Newport', 51.58, -2.99, 150), c('Wrexham', 53.05, -2.99, 65),
    c('Barry', 51.4, -3.27, 55), c('Bridgend', 51.51, -3.58, 50), c('Llanelli', 51.68, -4.16, 50), c('Merthyr Tydfil', 51.75, -3.38, 45),
    c('Rhyl', 53.32, -3.49, 26), c('Aberystwyth', 52.42, -4.08, 19), c('Bangor', 53.23, -4.13, 18), c('Carmarthen', 51.86, -4.31, 16)] },
  { code: 'NO', name: 'Noruega', continental: 'ERU', currency: 'NOK', eurRate: 11.5, economy: 0.8, locale: 'nb-NO', culture: 'no', tz: 'Europe/Oslo', nationalDay: '05-17', cities: [
    c('Oslo', 59.91, 10.75, 1100), c('Bergen', 60.39, 5.32, 290), c('Stavanger', 58.97, 5.73, 240), c('Trondheim', 63.43, 10.4, 210),
    c('Drammen', 59.74, 10.2, 120), c('Kristiansand', 58.15, 8.0, 115), c('Fredrikstad', 59.22, 10.93, 115), c('Tromsø', 69.65, 18.96, 77),
    c('Ålesund', 62.47, 6.15, 67), c('Tønsberg', 59.27, 10.41, 55), c('Bodø', 67.28, 14.4, 53), c('Hamar', 60.79, 11.07, 32)] },
  { code: 'SE', name: 'Suécia', continental: 'ERU', currency: 'SEK', eurRate: 11.3, economy: 0.9, locale: 'sv-SE', culture: 'sv', tz: 'Europe/Stockholm', nationalDay: '06-06', cities: [
    c('Stockholm', 59.33, 18.07, 2400), c('Göteborg', 57.71, 11.97, 1000), c('Malmö', 55.6, 13.0, 750), c('Uppsala', 59.86, 17.64, 230),
    c('Linköping', 58.41, 15.62, 165), c('Västerås', 59.61, 16.55, 155), c('Örebro', 59.27, 15.21, 155), c('Helsingborg', 56.05, 12.69, 150),
    c('Norrköping', 58.59, 16.19, 145), c('Jönköping', 57.78, 14.16, 145), c('Umeå', 63.83, 20.26, 130), c('Gävle', 60.67, 17.14, 105),
    c('Sundsvall', 62.39, 17.31, 100), c('Luleå', 65.58, 22.15, 80)] },
  { code: 'DK', name: 'Dinamarca', continental: 'ERU', currency: 'DKK', eurRate: 7.46, economy: 0.7, locale: 'da-DK', culture: 'da', tz: 'Europe/Copenhagen', nationalDay: '06-05', cities: [
    c('København', 55.68, 12.57, 2000), c('Aarhus', 56.16, 10.2, 350), c('Aalborg', 57.05, 9.92, 220), c('Odense', 55.4, 10.39, 210),
    c('Esbjerg', 55.48, 8.45, 72), c('Randers', 56.46, 10.04, 63), c('Kolding', 55.49, 9.47, 62), c('Horsens', 55.86, 9.85, 60),
    c('Vejle', 55.71, 9.54, 60), c('Roskilde', 55.64, 12.08, 52), c('Herning', 56.14, 8.97, 51), c('Silkeborg', 56.17, 9.55, 50)] },
];
