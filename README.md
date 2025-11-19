# Notions avancées - TP2 - Conversion de températures avec map()

## Consignes

Vous avez un tableau de températures en Fahrenheit provenant d’un capteur météo :

```ts
const temperaturesFahrenheit = [32, 50, 71.6, 23];
```

Vous devez les afficher dans votre application en Celsius.
La formule de conversion est :

$\text{Celsius} = (\text{Fahrenheit} − 32) \times \frac{5}{9}$

**Signature de la fonction :**

```ts
function convertToCelsius(temperatures: number[]): number[]
```

## Exemples

```ts
const temperaturesCelsius = convertToCelsius(temperaturesFahrenheit);
console.log(temperaturesCelsius); // [0, 10, 22, -5]
```
