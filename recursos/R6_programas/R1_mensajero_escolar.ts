// Reto 1 · Mensajero escolar (solución de referencia)
// Sigue la línea y se detiene en la estación de destino (segunda marca transversal).
// Eduard José Acosta Buelvas · PlatoBot · CC BY-NC-SA 4.0

// ===== CONFIGURACIÓN DEL ROBOT (la completa el docente una sola vez) =====
// Pines del sensor ultrasónico y de los sensores de línea según el cableado del kit.
const TRIG = DigitalPin.P14
const ECHO = DigitalPin.P15
const LINEA_IZQ = DigitalPin.P1
const LINEA_DER = DigitalPin.P2

// Funciones de movimiento. Reemplace la flecha de cada función por el bloque de
// motores de la extensión del kit (motor izquierdo y derecho con la velocidad
// indicada). Mientras tanto, el simulador muestra una flecha con la dirección.
function avanzar(vel: number) {
    basic.showArrow(ArrowNames.North)
}
function retroceder(vel: number) {
    basic.showArrow(ArrowNames.South)
}
function girarIzquierda(vel: number) {
    basic.showArrow(ArrowNames.West)
}
function girarDerecha(vel: number) {
    basic.showArrow(ArrowNames.East)
}
function detener() {
    basic.showIcon(IconNames.Square)
}
// Distancia en centímetros medida con el sensor ultrasónico
function distanciaCm(): number {
    pins.digitalWritePin(TRIG, 0)
    control.waitMicros(2)
    pins.digitalWritePin(TRIG, 1)
    control.waitMicros(10)
    pins.digitalWritePin(TRIG, 0)
    let t = pins.pulseIn(ECHO, PulseValue.High, 25000)
    if (t == 0) {
        return 999
    }
    return Math.idiv(t, 58)
}
// true cuando el sensor está sobre la línea negra (en algunos kits es al revés)
function sobreLinea(pin: DigitalPin): boolean {
    return pins.digitalReadPin(pin) == 1
}
// ===== FIN DE LA CONFIGURACIÓN =====

let marcas = 0
let enMarcha = false
input.onButtonPressed(Button.A, function () {
    marcas = 0
    enMarcha = true
})
basic.forever(function () {
    if (!(enMarcha)) {
        return
    }
    let izq = sobreLinea(LINEA_IZQ)
    let der = sobreLinea(LINEA_DER)
    if (izq && der) {
        marcas += 1
        if (marcas >= 2) {
            detener()
            enMarcha = false
            music.playTone(Note.G5, music.beat(BeatFraction.Whole))
            basic.showIcon(IconNames.Yes)
        } else {
            avanzar(35)
            basic.pause(400)
        }
    } else if (izq) {
        girarIzquierda(30)
    } else if (der) {
        girarDerecha(30)
    } else {
        avanzar(35)
    }
})
