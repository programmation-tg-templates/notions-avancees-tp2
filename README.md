# Notions avancées - TP2 - Conversion de températures avec map()

## Consignes

Vous avez un tableau de températures en Fahrenheit provenant d’un capteur météo :

```ts
const temperaturesFahrenheit = [32, 50, 71.6, 23];
```

Vous devez les afficher dans votre application en Celsius.
La formule de conversion est :

$\text{Celsius} = (\text{Fahrenheit} − 32) \times \frac{5}{9}$

Créez une fonction fléchée `toCelsius` qui prend en paramètre un tableau de températures en Fahrenheit et retourne un nouveau tableau avec les températures converties en Celsius.
Cette fonction doit utiliser la méthode `map()` des tableaux.

## Exemples

```ts
const temperaturesCelsius = toCelsius(temperaturesFahrenheit);
console.log(temperaturesCelsius); // [0, 10, 22, -5]
```
