import { Cloud, Droplets, LocateFixed, Search, Wind } from 'lucide-react';
import { useEffect, useState } from 'react';
// Pa usar axios debemos de importarlo
import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const config = {
	params: {
		appid: import.meta.env.VITE_OPEN_WEATHER_API_KEY,
		units: 'metric',
		lang: 'es',
	},
};

// 23 pa los iconos vamos a la api, hacemos un obj , pa cada condición meter un array con los códigos q pertenecen a esa condición,
const conditionsCodes = {
	thunderstorm: [200, 201, 202, 210, 211, 212, 221, 230, 231, 232],
	drizzle: [300, 301, 302, 310, 311, 312, 313, 314, 321],
	rain: [500, 501, 502, 503, 504, 511, 520, 521, 522, 531],
	snow: [600, 601, 602, 611, 612, 613, 615, 616, 620, 621, 622],
	atmosphere: [701, 711, 721, 731, 741, 751, 761, 762, 771, 781],
	clear: [800],
	clouds: [801, 802, 803, 804],
};

// 23 Podemos manejar imgs pa cada línea de cod
/*const icons = {
	thunderstorm: 'thunder.svg' || '⛈️',
	drizzle: 'rainy-2.svg' || '🌦️',
	rain: 'rainy-7.svg' || '🌧️',
	snow: 'snowy-6.svg' || '❄️',
	atmosphere: 'weather.svg' || '💨',
	clear: 'day.svg' || '☀️',
	clouds: 'cloudy-day-1.svg' || '☁️',
};*/
// 31 Vamos a hacerlo solo con emoji pa q no nos de undefined si quieren uds pueden poner una img
const icons = {
	thunderstorm: '⛈️',
	drizzle: '🌦️',
	rain: '🌧️',
	snow: '❄️',
	atmosphere: '💨',
	clear: '☀️',
	clouds: '☁️',
};

// 25 cpiamos  pegamos el iconUrl de la api
const iconUrl = 'https://openweathermap.org/img/wn/[icon]@4x.png';

function App() {
	const [cityName, setCityName] = useState('');
	// 11 Con las coordenadas podemos trabajar con otro estado. Que obtiene un obj de coordenadas. Inicialmente tiene un obj que esta en cero es pa q la api no truene
	// 11 ponemos en nulo pa q la busqueda sea mas limpia
	const [coords, setCoords] = useState(null);
	// * este estado maneja los datos del clima
	const [weather, setWeather] = useState(null);
	// 3 controlamos lo q el user escriba, una validacion
	const [searchValue, setSearchValue] = useState('');
	// 16 Al recargarlo te sale un nulo ahí pueden poner un loading pa toda la app... El loading inicia en true, lo inicializamos a true pa q cuando cargue/entres la aplicación se active el loading...
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// 19 Ya tenemos axios entonces debe cambiar todas las peticiones con fetch, reemplazamos fetch por axios
		// fetch('https://ipinfo.io/json')
		// 19 Usamos el método get de axios, Get es pa hacer una solicitud.
		axios
			.get('https://ipinfo.io/json')
			// 19 Axios compila todo x eso omitimos un paso y keda un solo then
			// .then((res) => res.json())
			// .then((data) => setCityName(data.city));
			// 19 Then va regresa una rpta de esa rpta la data.ciudad es lo q nos importa
			.then((res) => setCityName(res.data.city));
	}, []);

	const params = new URLSearchParams(config.params).toString();

	useEffect(() => {
		if (!cityName) return;
		// 16 ...retornar basado en una condición si la data no llega. Colocar una pantalla de carga
		setLoading(true);
		// 21 lo remplazamos por axios.get
		// fetch(BASE_URL + `?q=${cityName}&` + params)
		axios
			.get(BASE_URL + `?q=${cityName}&` + params)
			/* .then((res) => res.json())
			// 21 Una vez q obtengamos la rpta
			// * y debemos de setearlo
			.then((data) => {
				setWeather({
					city: data.name,
					country: data.sys.country,
					temp: data.main.temp,
					humidity: data.main.humidity,
					wind_speed: data.wind.speed,
					clouds: data.clouds.all,
					description: data.weather[0].description,
					icon: data.weather[0].icon,
				});
			}) */
			.then((res) => {
				// 22 O sino colocar res.data a cada uno, esto son buenas prácticas
				// const {data} = res
				setWeather({
					city: res.data.name,
					country: res.data.sys.country,
					temp: res.data.main.temp,
					humidity: res.data.main.humidity,
					wind_speed: res.data.wind.speed,
					clouds: res.data.clouds.all,
					description: res.data.weather[0].description,
					icon: res.data.weather[0].icon,
					// 24 En lugar de traernos el icono nos traemos el id
					iconCode: res.data.weather[0].id,
				});
			})
			// 16 Y usamos el loading pa condicionar la vista de nuestra app. Si el loading esta activo retornar. 17 en el finally le decimos una ves q obtengas todos los datos quita el loading. 17 ... y al obtener los datos desactives el loading
			.finally(() => setLoading(false));
	}, [cityName]);

	// 13 Ahora necesitamos obtener el estado del clima basado en coordenadas. Hacemos otra solicitud fetch
	useEffect(() => {
		if (!coords) return;
		// 18 quieren al aplicarlo ósea cuando soliciten la coordenada se active el loader...
		setLoading(true);
		// 14 Solo hacemos la solicitud si las coordenadas llegan, cuando tengamos las coordenadas. Siempre debemos concatenar los parámetro pa enviarlos ya q ahí esta configurada nuestra api key, Si no la mandamos no nos mandaran los datos
		// fetch(BASE_URL + `?lat=${coords.lat}&lon=${coords.lon}&` + params)
		axios
			.get(BASE_URL + `?lat=${coords.lat}&lon=${coords.lon}&` + params)
			// 15 hacemos los then o copiamo y pegamos igual al de arriba
			/*.then((res) => res.json())
			.then((data) => {
				// 16 Una vez q obtengamos la latitud y long solo seteamos el weather. Y se cambia automáticamente

				setWeather({
					city: data.name,
					country: data.sys.country,
					temp: data.main.temp,
					humidity: data.main.humidity,
					wind_speed: data.wind.speed,
					clouds: data.clouds.all,
					description: data.weather[0].description,
					icon: data.weather[0].icon,
				});
			})*/
			// 22 tbn debemos hacerlo con el efecto de las coordenadas
			.then((res) => {
				setWeather({
					city: res.data.name,
					country: res.data.sys.country,
					temp: res.data.main.temp,
					humidity: res.data.main.humidity,
					wind_speed: res.data.wind.speed,
					clouds: res.data.clouds.all,
					description: res.data.weather[0].description,
					icon: res.data.weather[0].icon,
					// 24 aca tbn
					iconCode: res.data.weather[0].id,
				});
			})
			// 18 ...y al obtener los datos desactives el loading
			.finally(() => setLoading(false));
	}, [coords]);

	const handleSubmit = (e) => {
		// 1 evitar q se refresque el formulario al realizar la búsqueda
		e.preventDefault();
		// 2 podemos agregar un alert q diga buscando, y asi la pag no se recarga
		// alert('Buscando...');

		// 5 Y hacemos una validación. Si el searchValue esta vacio q no haga nada q solo retorne y si tiene datos seteamos con setCityName con el valor de searchValue
		if (searchValue.trim() === '') return;
		setCityName(searchValue);
		// 19 Limpiar el input después de hacer la búsqueda
		setSearchValue('');
	};

	// 9 Func pa obtener las coordenadas
	const getCoords = () => {
		// 9 verificar q el navegador tenga acceso a la geolocalización, Si navigator.geolocalizacion, Si regresa un true en este if no va entrar, xq dice si no esta soportado, Mandamos una alerta al navegador pa q mande ese mensaje
		if (!navigator.geolocation) {
			alert('Geolocalización no es soportada por tu navegador');
			return;
		}
		// 10 ...En success es si todo sale bn al usuario le dan permiso pa usar la geoloca. Y la otra func nos pasa el obj donde no te dan la geolocal, xq rechazaste los permisos no te da la localización
		// const success = (pos) => {
		// };
		// 11 Ahora tenemos q setearlas lat y lon. Usando la func success sacamos coords. Sacamos de coords la latitude y long. Esto nos sirve para rellenar el obj y reemplazar lat y lon
		const success = ({ coords }) =>
			setCoords({
				lat: coords.latitude,
				lon: coords.longitude,
			});
		// 12 Necesitamos otro efecto pa la nueva solicitud basada en coordenadas. Por ahora acá solo pondremos una alerta
		const error = (err) => {
			alert('No se pudo obtener tu ubicación');
		};

		// 10 Si la geolocalización esta soportado usamos este método getCurretPosition, Pa obtener los datos de las coordenadas y pedir permiso al usuario pa q active lo q es la geolocalización, De donde obtiene 2 callbacks, Son dos funciones q recibe, podemos pasar estos callbacks o funciones...
		// navigator.geolocation.getCurrentPosition(()=>{}, ()=>{})
		navigator.geolocation.getCurrentPosition(success, error);
	};

	// 17 Y usamos el loading pa condicionar la vista de nuestra app. Si el loading esta activo en lugar de retornar el jsx q esta abajo retornar esto que te paso
	if (loading)
		return (
			<div className="bg-sky-300 min-h-dvh grid place-content-center">
				<div className="flex flex-col items-center gap-4">
					{/* 17 Esta es la parte del círculo */}
					<div className="size-12 border-4 border-white border-t-sky-500 rounded-full animate-spin"></div>
					<span className="text-sky-700 font-semibold">Cargando...</span>
				</div>
			</div>
		);

	// 29 pa los iconos usamos un obj, hay formas de iterar objs con un for
	// for (const condition in conditionsCodes) {
	// }
	const conditionKeys = Object.keys(conditionsCodes);

	// 29 Esto me sirve pa mapear, uso cada una de las llaves de esa línea de cod del conditionCodes y paso la llave, 'K' representa cada una de las llaves.  pa acceder a las propiedades no solo pueden usar la notación de punto sino tbn la de corchetes
	// const icons = conditionKeys.map(k => conditionsCodes[k]);

	// 30 Dsps de mapear cada uno le preguntamos si incluyes el weather iconCod si es así incluye el icono si no No hagas nada. Y cambiamos el nombre.
	/*const iconsIndex = conditionKeys.map((k) =>
		conditionsCodes[k].includes(weather?.iconCode) ? icons[k] : null,
	);*/
	// 32 Si solo queremos uno, usar un find
	const iconsIndex = conditionKeys.find((k) =>
		conditionsCodes[k].includes(weather?.iconCode),
	);

	return (
		<div className="bg-sky-300 min-h-dvh grid place-content-center">
			{/* <h1>App</h1> */}
			{/* ? */}
			{/* <h2>City: {cityName && cityName}</h2> */}
			{/* * lo colocamos aca pa visualizarlo */}
			<div className="bg-white p-5 rounder-2x1 shadow-md ">
				{/* 8 Pa q se coloque del lado derecho y tenga un espaciado */}
				<div className="flex items-center gap-2">
					{/* 1 escucha cuando le den enter al formulario, se agrega al form como un evento del submit, pasamos la func handleSubmit y esa func controla su evento */}
					<form
						onSubmit={handleSubmit}
						className="flex items-center gap-2 border border-gray-300 rounded p-2"
					>
						<Search className="size-5 text-gray-400" />
						<input
							type="text"
							className="w-full outline-0"
							// 3 En el input colocamos el value y q lo maneja la var de estado llamada searchValue
							value={searchValue}
							// 4 Y en el evento onChange obtenemos del evento, el mismo elemento e.target hace referencia al mismo elemento. Esta info el usuario escribe
							// onChange={(e)=>e.target.value}
							// 4 Utilizamos la func setSearchValue y la vamos ejecutar. Y pasamos el e.target.value pa q de esta manera pueda capturar todo lo q el usuario vaya escribiendo
							onChange={(e) => setSearchValue(e.target.value)}
							// 20 Agregamos un placeholder pa q la gente sepa q debe hacer ahí
							placeholder="Buscar ciudad..."
						/>
					</form>

					{/* 6 geolocalización, Solicitud basada en coordenadas. Colocamos un botón, damos estilos */}
					{/* 8 Cuando le demos un group has un hover y el texto más oscuro*/}
					{/* 9 Solo se va activar cuando le demos click a este botón, onClick */}
					<button
						onClick={getCoords}
						className="group border border-gray-300 rounded p-2.5 cursor-pointer"
					>
						{/* 6 Colocamos un icono, lo traemos de Lucide, importo, pa la geolocalización y usamos target */}
						{/* <Target className="size-5 text-gray-400" /> */}
						{/* 8 Cuando el usuario le dé al botón nos pida permiso pa activar la geolocalización. En lugar del icono target podemos usar location */}
						<LocateFixed className="size-5 text-gray-400 group-hover:text-gray-900 transition-colors duration-300" />
						{/* 7 Ponemos un span. Pa q no se visualice hidden*/}
						<span className="hidden">Geolocalización</span>
					</button>
				</div>

				<div className="mt-4 space-y-4">
					<div className="size-28 bg-white rounded mx-auto flex items-center justify-center">
						{/* 24 tbn aca, Y aquí lo agregamos, 25 con el metodo replace. Rempláceme tal cosa por wheater.icon*/}
						{/* <img
							src="{iconUrl.replace('[icon]', weather.icon)}"
							alt="{weather.description}"
						/> */}

						{/* 29 Tbn se puede hacer de otra forma 31 pa q se pueda visualizar el icono */}
						<span role="img" className="text-7xl">
							{icons[iconsIndex]}
						</span>
					</div>

					<h2 className="text-5xl font-bold flex items-start justify-center">
						{weather.temp.toFixed(0)}
						<span className="text-xl">ºC</span>
					</h2>
					<h3 className="text-2xl font-semibold text-center">
						{weather.city}, {weather.country}
					</h3>
					<p className="text-gray-500 text-center">{weather.description}</p>

						<ul className="flex items-center justify-evenly gap-2 ">
							<li>
								<span className="flex items-center gap-1">
									<Wind className='size-5 text-sky-500'/>
									<span className="text-xs">
										{weather.wind_speed} <span>Km/h</span>
										<span className="block">Viento</span>
									</span>
								</span>
							</li>

							<li>
								<span className="flex items-center gap-1">
									<Droplets className='size-5 text-sky-500'/>
									<span className="text-xs">
										{weather.humidity} <span>%</span>
										<span className="block">Humedad</span>
									</span>
								</span>
							</li>

							<li>
								<span className="flex items-center gap-1">
									<Cloud className='size-5 text-sky-500'/>
									<span className="text-xs">
										{weather.clouds} <span>%</span>
										<span className="block">Nubes</span>
									</span>
								</span>
							</li>
						</ul>
					
				</div>

				{/* * mostramos la data del clima en formato json pa ver si funciona */}
				{/* <pre>{JSON.stringify(weather, null, 2)}</pre> */}
			</div>
		</div>
	);
}

export default App;
