from flask import Flask, render_template, request, jsonify
from datetime import datetime, date, timezone
import math
import ephem
import pytz
import os

app = Flask(__name__)

# Constants
LAT, LON, ELEV = 10.2306, 77.4686, 2343
IST = pytz.timezone("Asia/Kolkata")

PLANETS = {
    "Mercury": ephem.Mercury,
    "Venus": ephem.Venus,
    "Mars": ephem.Mars,
    "Jupiter": ephem.Jupiter,
    "Saturn": ephem.Saturn,
    "Uranus": ephem.Uranus,
    "Neptune": ephem.Neptune,
    "Pluto": ephem.Pluto,
}

def to_12hr(utc_time):
    if isinstance(utc_time, ephem.Date):
        utc_dt = utc_time.datetime().replace(tzinfo=timezone.utc)
        ist_dt = utc_dt.astimezone(IST)
        return ist_dt.strftime("%I:%M %p")
    return "N/A"

def azimuth_to_direction(az_rad):
    deg = math.degrees(az_rad) % 360
    dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
    return dirs[int((deg + 22.5) // 45) % 8]

def moon_phase_name(phase):
    if phase < 0.03 or phase > 0.97:
        return "New Moon"
    elif phase < 0.22:
        return "Waxing Crescent"
    elif phase < 0.28:
        return "First Quarter"
    elif phase < 0.47:
        return "Waxing Gibbous"
    elif phase < 0.53:
        return "Full Moon"
    elif phase < 0.72:
        return "Waning Gibbous"
    elif phase < 0.78:
        return "Last Quarter"
    else:
        return "Waning Crescent"

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/sky-events')
def sky_events():
    selected_date = request.args.get('selected_date')
    if not selected_date:
        return jsonify({'error': 'Date parameter required'}), 400
    
    try:
        dt = datetime.strptime(selected_date, "%Y-%m-%d").date()
    except ValueError:
        return jsonify({'error': 'Invalid date format, expected YYYY-MM-DD'}), 400

    obs = ephem.Observer()
    obs.lat, obs.lon, obs.elev = str(LAT), str(LON), ELEV
    obs.date = dt.strftime("%Y/%m/%d")

    objects = [("Sun", ephem.Sun()), ("Moon", ephem.Moon())]
    for name, cls in PLANETS.items():
        objects.append((name, cls()))

    rows = []
    for name, body in objects:
        rise = trans = set_ = "N/A"
        dirs = ["N/A", "N/A", "N/A"]

        # Compute rise/transit/set times
        try:
            rise = obs.next_rising(body)
        except:
            pass
        try:
            trans = obs.next_transit(body)
        except:
            pass
        try:
            set_ = obs.next_setting(body)
        except:
            pass

        # Directions at rise/transit/set
        for i, t in enumerate([rise, trans, set_]):
            if isinstance(t, ephem.Date):
                obs.date = t
                body.compute(obs)
                dirs[i] = azimuth_to_direction(body.az)

        # Current elevation/azimuth
        obs.date = datetime.now(timezone.utc)
        body.compute(obs)
        elevation = math.degrees(body.alt)
        azimuth = azimuth_to_direction(body.az)
        visible = "Yes" if elevation > 0 else "No"

        note = ""
        if name == "Moon":
            obs.date = f"{dt.strftime('%Y/%m/%d')} 12:00"
            moon = ephem.Moon(obs)
            illum = moon.phase
            note = f"{moon_phase_name(moon.moon_phase)}, {illum:.1f}%"

        rows.append({
            'object': name,
            'rise': to_12hr(rise),
            'rise_dir': dirs[0],
            'transit': to_12hr(trans),
            'transit_dir': dirs[1],
            'set': to_12hr(set_),
            'set_dir': dirs[2],
            'elevation_deg': f"{elevation:.1f}",
            'azimuth_dir': azimuth,
            'visible': visible,
            'notes': note
        })

    return jsonify({
        'date': selected_date,
        'location': 'Kodaikanal, India',
        'coordinates': {
            'latitude': LAT,
            'longitude': LON,
            'elevation': ELEV
        },
        'rows': rows
    })

@app.route('/api/current-time')
def current_time():
    """Get current time in IST"""
    now = datetime.now(IST)
    return jsonify({
        'ist_time': now.strftime("%I:%M:%S %p"),
        'ist_date': now.strftime("%B %d, %Y"),
        'day_of_week': now.strftime("%A"),
        'timezone': 'Asia/Kolkata'
    })

@app.route('/api/location-info')
def location_info():
    """Get location information"""
    return jsonify({
        'name': 'Kodaikanal',
        'country': 'India',
        'latitude': LAT,
        'longitude': LON,
        'elevation': ELEV,
        'timezone': 'Asia/Kolkata',
        'description': 'A hill station in the Western Ghats, known for its clear skies and astronomical observations.'
    })

@app.route('/health')
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'version': '1.0.0'
    })

if __name__ == '__main__':
    # Ensure templates directory exists
    if not os.path.exists('templates'):
        os.makedirs('templates')
    
    # Ensure static directories exist
    for static_dir in ['static', 'static/css', 'static/js']:
        if not os.path.exists(static_dir):
            os.makedirs(static_dir)
    
    print("🌌 Cosmic Observatory starting up...")
    print("📍 Location: Kodaikanal, India")
    print("🚀 Server running at http://localhost:5000")
    print("📱 Open your browser and navigate to the URL above")
    
    app.run(debug=True, host='0.0.0.0', port=5000)