interface Point$1 {
    x: number;
    y: number;
}
interface Port$1 {
    x: number;
    y: number;
    labels: string[];
}
interface PathPrimitive$1 {
    type: "path";
    fill?: boolean;
    points: Point$1[];
    color: string;
    closed?: boolean;
    strokeWidth?: number;
}
interface TextPrimitive$1 {
    type: "text";
    text: string;
    fontSize?: number;
    x: number;
    y: number;
    anchor: NinePointAnchor$1;
}
interface CirclePrimitive$1 {
    type: "circle";
    x: number;
    y: number;
    radius: number;
    fill: boolean;
    color: string;
}
interface BoxPrimitive$1 {
    type: "box";
    x: number;
    y: number;
    width: number;
    height: number;
    anchor: string;
}
type Primitive$1 = PathPrimitive$1 | TextPrimitive$1 | CirclePrimitive$1 | BoxPrimitive$1;
interface SchSymbol$1 {
    /** Older artwork retained for saved circuits with different terminal positions. */
    legacyVariants?: SchSymbol$1[];
    primitives: Primitive$1[];
    center: Point$1;
    ports: Port$1[];
    size: {
        width: number;
        height: number;
    };
}
type NinePointAnchor$1 = "top_left" | "top_right" | "bottom_left" | "bottom_right" | "center" | "middle_top" | "middle_bottom" | "middle_left" | "middle_right";

declare function getInnerSvg(symbol: SchSymbol$1, options?: {
    width?: number;
    height?: number;
    debug?: boolean;
}): string;
declare function getSvg(symbol: SchSymbol$1, options?: {
    width?: number;
    height?: number;
    debug?: boolean;
}): string;

declare function resizeSymbol(symbol: SchSymbol$1, newSize: {
    width?: number;
    height?: number;
}): SchSymbol$1;

interface Point {
    x: number;
    y: number;
}
interface Port {
    x: number;
    y: number;
    labels: string[];
}
interface PathPrimitive {
    type: "path";
    fill?: boolean;
    points: Point[];
    color: string;
    closed?: boolean;
    strokeWidth?: number;
}
interface TextPrimitive {
    type: "text";
    text: string;
    fontSize?: number;
    x: number;
    y: number;
    anchor: NinePointAnchor;
}
interface CirclePrimitive {
    type: "circle";
    x: number;
    y: number;
    radius: number;
    fill: boolean;
    color: string;
}
interface BoxPrimitive {
    type: "box";
    x: number;
    y: number;
    width: number;
    height: number;
    anchor: string;
}
type Primitive = PathPrimitive | TextPrimitive | CirclePrimitive | BoxPrimitive;
interface SchSymbol {
    /** Older artwork retained for saved circuits with different terminal positions. */
    legacyVariants?: SchSymbol[];
    primitives: Primitive[];
    center: Point;
    ports: Port[];
    size: {
        width: number;
        height: number;
    };
}
type NinePointAnchor = "top_left" | "top_right" | "bottom_left" | "bottom_right" | "center" | "middle_top" | "middle_bottom" | "middle_left" | "middle_right";

declare const _default: {
    ac_voltmeter_down: SchSymbol;
    ac_voltmeter_horz: SchSymbol;
    ac_voltmeter_left: SchSymbol;
    ac_voltmeter_right: SchSymbol;
    ac_voltmeter_up: SchSymbol;
    ac_voltmeter_vert: SchSymbol;
    and_gate_down: SchSymbol;
    and_gate_left: SchSymbol;
    and_gate_right: SchSymbol;
    and_gate_up: SchSymbol;
    avalanche_diode_down: SchSymbol;
    avalanche_diode_horz: SchSymbol;
    avalanche_diode_left: SchSymbol;
    avalanche_diode_right: SchSymbol;
    avalanche_diode_sm_down: SchSymbol;
    avalanche_diode_sm_left: SchSymbol;
    avalanche_diode_sm_right: SchSymbol;
    avalanche_diode_sm_up: SchSymbol;
    avalanche_diode_up: SchSymbol;
    avalanche_diode_vert: SchSymbol;
    avalanche_diode_xs_down: SchSymbol;
    avalanche_diode_xs_left: SchSymbol;
    avalanche_diode_xs_right: SchSymbol;
    avalanche_diode_xs_up: SchSymbol;
    backward_diode_down: SchSymbol;
    backward_diode_left: SchSymbol;
    backward_diode_right: SchSymbol;
    backward_diode_up: SchSymbol;
    battery_down: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    battery_horz: SchSymbol;
    battery_left: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    battery_right: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    battery_up: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    battery_vert: SchSymbol;
    boxresistor_down: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    boxresistor_left: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    boxresistor_right: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    boxresistor_sm_down: SchSymbol;
    boxresistor_sm_left: SchSymbol;
    boxresistor_sm_right: SchSymbol;
    boxresistor_sm_up: SchSymbol;
    boxresistor_small_down: SchSymbol;
    boxresistor_small_left: SchSymbol;
    boxresistor_small_right: SchSymbol;
    boxresistor_small_up: SchSymbol;
    boxresistor_up: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    boxresistor_xs_down: SchSymbol;
    boxresistor_xs_left: SchSymbol;
    boxresistor_xs_right: SchSymbol;
    boxresistor_xs_up: SchSymbol;
    bridged_ground_down: SchSymbol;
    bridged_ground_left: SchSymbol;
    bridged_ground_right: SchSymbol;
    bridged_ground_up: SchSymbol;
    capacitor_down: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    capacitor_left: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    capacitor_polarized_down: SchSymbol;
    capacitor_polarized_left: SchSymbol;
    capacitor_polarized_right: SchSymbol;
    capacitor_polarized_up: SchSymbol;
    capacitor_right: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    capacitor_sm_down: SchSymbol;
    capacitor_sm_left: SchSymbol;
    capacitor_sm_right: SchSymbol;
    capacitor_sm_up: SchSymbol;
    capacitor_up: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    capacitor_xs_down: SchSymbol;
    capacitor_xs_left: SchSymbol;
    capacitor_xs_right: SchSymbol;
    capacitor_xs_up: SchSymbol;
    constant_current_diode_down: SchSymbol;
    constant_current_diode_horz: SchSymbol;
    constant_current_diode_left: SchSymbol;
    constant_current_diode_right: SchSymbol;
    constant_current_diode_up: SchSymbol;
    constant_current_diode_vert: SchSymbol;
    crystal_4pin_down: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    crystal_4pin_left: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    crystal_4pin_right: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    crystal_4pin_up: {
        size: {
            width: number;
            height: number;
        };
        legacyVariants: SchSymbol[];
        primitives: Primitive$1[];
        center: Point$1;
        ports: Port$1[];
    };
    crystal_down: SchSymbol;
    crystal_left: SchSymbol;
    crystal_right: SchSymbol;
    crystal_up: SchSymbol;
    current_source_down: SchSymbol;
    current_source_left: SchSymbol;
    current_source_right: SchSymbol;
    current_source_up: SchSymbol;
    darlington_pair_transistor_down: SchSymbol;
    darlington_pair_transistor_horz: SchSymbol;
    darlington_pair_transistor_left: SchSymbol;
    darlington_pair_transistor_right: SchSymbol;
    darlington_pair_transistor_up: SchSymbol;
    darlington_pair_transistor_vert: SchSymbol;
    dc_ammeter_down: SchSymbol;
    dc_ammeter_horz: SchSymbol;
    dc_ammeter_left: SchSymbol;
    dc_ammeter_right: SchSymbol;
    dc_ammeter_up: SchSymbol;
    dc_ammeter_vert: SchSymbol;
    dc_voltmeter_down: SchSymbol;
    dc_voltmeter_horz: SchSymbol;
    dc_voltmeter_left: SchSymbol;
    dc_voltmeter_right: SchSymbol;
    dc_voltmeter_up: SchSymbol;
    dc_voltmeter_vert: SchSymbol;
    diac_down: SchSymbol;
    diac_horz: SchSymbol;
    diac_left: SchSymbol;
    diac_right: SchSymbol;
    diac_up: SchSymbol;
    diac_vert: SchSymbol;
    digital_ground_down: SchSymbol;
    digital_ground_left: SchSymbol;
    digital_ground_right: SchSymbol;
    digital_ground_up: SchSymbol;
    diode_down: SchSymbol;
    diode_left: SchSymbol;
    diode_right: SchSymbol;
    diode_sm_down: SchSymbol;
    diode_sm_left: SchSymbol;
    diode_sm_right: SchSymbol;
    diode_sm_up: SchSymbol;
    diode_up: SchSymbol;
    diode_xs_down: SchSymbol;
    diode_xs_left: SchSymbol;
    diode_xs_right: SchSymbol;
    diode_xs_up: SchSymbol;
    dpdt_normally_closed_switch_down: SchSymbol;
    dpdt_normally_closed_switch_left: SchSymbol;
    dpdt_normally_closed_switch_right: SchSymbol;
    dpdt_normally_closed_switch_up: SchSymbol;
    dpdt_switch_down: SchSymbol;
    dpdt_switch_left: SchSymbol;
    dpdt_switch_right: SchSymbol;
    dpdt_switch_up: SchSymbol;
    dpst_normally_closed_switch_down: SchSymbol;
    dpst_normally_closed_switch_left: SchSymbol;
    dpst_normally_closed_switch_right: SchSymbol;
    dpst_normally_closed_switch_up: SchSymbol;
    dpst_switch_down: SchSymbol;
    dpst_switch_left: SchSymbol;
    dpst_switch_right: SchSymbol;
    dpst_switch_up: SchSymbol;
    dual_series_schottky_diode_down: SchSymbol;
    dual_series_schottky_diode_left: SchSymbol;
    dual_series_schottky_diode_right: SchSymbol;
    dual_series_schottky_diode_up: SchSymbol;
    ferrite_bead_down: SchSymbol;
    ferrite_bead_left: SchSymbol;
    ferrite_bead_right: SchSymbol;
    ferrite_bead_up: SchSymbol;
    filled_diode_down: SchSymbol;
    filled_diode_horz: SchSymbol;
    filled_diode_left: SchSymbol;
    filled_diode_right: SchSymbol;
    filled_diode_up: SchSymbol;
    filled_diode_vert: SchSymbol;
    frequency_meter_horz: SchSymbol;
    frequency_meter_vert: {
        primitives: Primitive$1[];
        legacyVariants?: SchSymbol[];
        center: Point$1;
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    fuse_horz: SchSymbol;
    fuse_vert: SchSymbol;
    ground_down: SchSymbol;
    ground_horz: SchSymbol;
    ground_left: SchSymbol;
    ground_right: SchSymbol;
    ground_up: SchSymbol;
    ground_vert: SchSymbol;
    gunn_diode_horz: SchSymbol;
    gunn_diode_vert: SchSymbol;
    icled_down: SchSymbol;
    icled_left: SchSymbol;
    icled_right: SchSymbol;
    icled_up: SchSymbol;
    igbt_transistor_horz: SchSymbol;
    igbt_transistor_vert: SchSymbol;
    illuminated_push_button_normally_open_horz: SchSymbol;
    illuminated_push_button_normally_open_vert: SchSymbol;
    inductor_down: SchSymbol;
    inductor_left: SchSymbol;
    inductor_right: SchSymbol;
    inductor_up: SchSymbol;
    laser_diode_down: SchSymbol;
    laser_diode_left: SchSymbol;
    laser_diode_right: SchSymbol;
    laser_diode_up: SchSymbol;
    led_down: SchSymbol;
    led_left: SchSymbol;
    led_right: SchSymbol;
    led_sm_down: SchSymbol;
    led_sm_left: SchSymbol;
    led_sm_right: SchSymbol;
    led_sm_up: SchSymbol;
    led_up: SchSymbol;
    led_xs_down: SchSymbol;
    led_xs_left: SchSymbol;
    led_xs_right: SchSymbol;
    led_xs_up: SchSymbol;
    light_dependent_resistor_horz: SchSymbol;
    light_dependent_resistor_vert: SchSymbol;
    mosfet_depletion_normally_on_horz: SchSymbol;
    mosfet_depletion_normally_on_vert: SchSymbol;
    mushroom_head_normally_open_momentary_horz: SchSymbol;
    mushroom_head_normally_open_momentary_vert: SchSymbol;
    n_channel_d_mosfet_transistor_gate_bottom_drain_left: SchSymbol;
    n_channel_d_mosfet_transistor_gate_bottom_drain_right: SchSymbol;
    n_channel_d_mosfet_transistor_gate_left_drain_bottom: SchSymbol;
    n_channel_d_mosfet_transistor_gate_left_drain_top: SchSymbol;
    n_channel_d_mosfet_transistor_gate_right_drain_bottom: SchSymbol;
    n_channel_d_mosfet_transistor_gate_right_drain_top: SchSymbol;
    n_channel_d_mosfet_transistor_gate_top_drain_left: SchSymbol;
    n_channel_d_mosfet_transistor_gate_top_drain_right: SchSymbol;
    n_channel_d_mosfet_transistor_horz: SchSymbol;
    n_channel_d_mosfet_transistor_vert: SchSymbol;
    n_channel_e_mosfet_transistor_gate_bottom_drain_left: SchSymbol;
    n_channel_e_mosfet_transistor_gate_bottom_drain_right: SchSymbol;
    n_channel_e_mosfet_transistor_gate_left_drain_bottom: SchSymbol;
    n_channel_e_mosfet_transistor_gate_left_drain_top: SchSymbol;
    n_channel_e_mosfet_transistor_gate_right_drain_bottom: SchSymbol;
    n_channel_e_mosfet_transistor_gate_right_drain_top: SchSymbol;
    n_channel_e_mosfet_transistor_gate_top_drain_left: SchSymbol;
    n_channel_e_mosfet_transistor_gate_top_drain_right: SchSymbol;
    n_channel_e_mosfet_transistor_horz: SchSymbol;
    n_channel_e_mosfet_transistor_vert: SchSymbol;
    njfet_transistor_horz: SchSymbol;
    njfet_transistor_vert: SchSymbol;
    not_connected_down: SchSymbol;
    not_connected_left: SchSymbol;
    not_connected_right: SchSymbol;
    not_connected_up: SchSymbol;
    npn_bipolar_transistor_down: SchSymbol;
    npn_bipolar_transistor_horz: SchSymbol;
    npn_bipolar_transistor_left: SchSymbol;
    npn_bipolar_transistor_right: SchSymbol;
    npn_bipolar_transistor_up: SchSymbol;
    npn_bipolar_transistor_vert: SchSymbol;
    opamp_no_power_down: SchSymbol;
    opamp_no_power_left: SchSymbol;
    opamp_no_power_right: SchSymbol;
    opamp_no_power_up: SchSymbol;
    opamp_with_power_down: SchSymbol;
    opamp_with_power_left: SchSymbol;
    opamp_with_power_right: SchSymbol;
    opamp_with_power_up: SchSymbol;
    p_channel_d_mosfet_transistor_gate_bottom_drain_left: SchSymbol;
    p_channel_d_mosfet_transistor_gate_bottom_drain_right: SchSymbol;
    p_channel_d_mosfet_transistor_gate_left_drain_bottom: SchSymbol;
    p_channel_d_mosfet_transistor_gate_left_drain_top: SchSymbol;
    p_channel_d_mosfet_transistor_gate_right_drain_bottom: SchSymbol;
    p_channel_d_mosfet_transistor_gate_right_drain_top: SchSymbol;
    p_channel_d_mosfet_transistor_gate_top_drain_left: SchSymbol;
    p_channel_d_mosfet_transistor_gate_top_drain_right: SchSymbol;
    p_channel_d_mosfet_transistor_horz: SchSymbol;
    p_channel_d_mosfet_transistor_vert: SchSymbol;
    p_channel_e_mosfet_transistor_gate_bottom_drain_left: SchSymbol;
    p_channel_e_mosfet_transistor_gate_bottom_drain_right: SchSymbol;
    p_channel_e_mosfet_transistor_gate_left_drain_bottom: SchSymbol;
    p_channel_e_mosfet_transistor_gate_left_drain_top: SchSymbol;
    p_channel_e_mosfet_transistor_gate_right_drain_bottom: SchSymbol;
    p_channel_e_mosfet_transistor_gate_right_drain_top: SchSymbol;
    p_channel_e_mosfet_transistor_gate_top_drain_left: SchSymbol;
    p_channel_e_mosfet_transistor_gate_top_drain_right: SchSymbol;
    p_channel_e_mosfet_transistor_horz: SchSymbol;
    p_channel_e_mosfet_transistor_vert: SchSymbol;
    photodiode_horz: SchSymbol;
    photodiode_vert: SchSymbol;
    phototransistor_optocoupler_down: SchSymbol;
    phototransistor_optocoupler_left: SchSymbol;
    phototransistor_optocoupler_right: SchSymbol;
    phototransistor_optocoupler_up: SchSymbol;
    pjfet_transistor_horz: SchSymbol;
    pjfet_transistor_vert: SchSymbol;
    pnp_bipolar_transistor_down: SchSymbol;
    pnp_bipolar_transistor_horz: SchSymbol;
    pnp_bipolar_transistor_left: SchSymbol;
    pnp_bipolar_transistor_right: SchSymbol;
    pnp_bipolar_transistor_up: SchSymbol;
    pnp_bipolar_transistor_vert: SchSymbol;
    potentiometer_horz: SchSymbol;
    potentiometer_vert: SchSymbol;
    potentiometer2_down: SchSymbol;
    potentiometer2_left: SchSymbol;
    potentiometer2_right: SchSymbol;
    potentiometer2_up: SchSymbol;
    potentiometer3_down: SchSymbol;
    potentiometer3_left: SchSymbol;
    potentiometer3_right: SchSymbol;
    potentiometer3_up: SchSymbol;
    power_factor_meter_horz: SchSymbol;
    power_factor_meter_vert: SchSymbol;
    push_button_normally_closed_momentary_horz: SchSymbol;
    push_button_normally_closed_momentary_vert: SchSymbol;
    push_button_normally_open_momentary_down: SchSymbol;
    push_button_normally_open_momentary_horz: SchSymbol;
    push_button_normally_open_momentary_left: SchSymbol;
    push_button_normally_open_momentary_right: SchSymbol;
    push_button_normally_open_momentary_up: SchSymbol;
    push_button_normally_open_momentary_vert: SchSymbol;
    rail_down: SchSymbol;
    rail_left: SchSymbol;
    rail_right: SchSymbol;
    rail_up: SchSymbol;
    rectifier_diode_horz: SchSymbol;
    rectifier_diode_vert: SchSymbol;
    resistor_down: SchSymbol;
    resistor_left: SchSymbol;
    resistor_right: SchSymbol;
    resistor_sm_down: SchSymbol;
    resistor_sm_left: SchSymbol;
    resistor_sm_right: SchSymbol;
    resistor_sm_up: SchSymbol;
    resistor_up: SchSymbol;
    resistor_xs_down: SchSymbol;
    resistor_xs_left: SchSymbol;
    resistor_xs_right: SchSymbol;
    resistor_xs_up: SchSymbol;
    resonator_down: SchSymbol;
    resonator_horz: SchSymbol;
    resonator_left: SchSymbol;
    resonator_right: SchSymbol;
    resonator_up: SchSymbol;
    resonator_vert: SchSymbol;
    schmitt_trigger_inverter_down: SchSymbol;
    schmitt_trigger_inverter_left: SchSymbol;
    schmitt_trigger_inverter_right: SchSymbol;
    schmitt_trigger_inverter_up: SchSymbol;
    schottky_diode_down: SchSymbol;
    schottky_diode_left: SchSymbol;
    schottky_diode_right: SchSymbol;
    schottky_diode_up: SchSymbol;
    silicon_controlled_rectifier_horz: SchSymbol;
    silicon_controlled_rectifier_vert: SchSymbol;
    solderjumper2_bridged12_down: SchSymbol;
    solderjumper2_bridged12_left: SchSymbol;
    solderjumper2_bridged12_right: SchSymbol;
    solderjumper2_bridged12_up: SchSymbol;
    solderjumper2_down: SchSymbol;
    solderjumper2_left: SchSymbol;
    solderjumper2_right: SchSymbol;
    solderjumper2_up: SchSymbol;
    solderjumper3_bridged12_down: SchSymbol;
    solderjumper3_bridged12_left: SchSymbol;
    solderjumper3_bridged12_right: SchSymbol;
    solderjumper3_bridged12_up: SchSymbol;
    solderjumper3_bridged123_down: SchSymbol;
    solderjumper3_bridged123_left: SchSymbol;
    solderjumper3_bridged123_right: SchSymbol;
    solderjumper3_bridged123_up: SchSymbol;
    solderjumper3_bridged23_down: SchSymbol;
    solderjumper3_bridged23_left: SchSymbol;
    solderjumper3_bridged23_right: SchSymbol;
    solderjumper3_bridged23_up: SchSymbol;
    solderjumper3_down: SchSymbol;
    solderjumper3_left: SchSymbol;
    solderjumper3_right: SchSymbol;
    solderjumper3_up: SchSymbol;
    spdt_normally_closed_switch_down: SchSymbol;
    spdt_normally_closed_switch_left: SchSymbol;
    spdt_normally_closed_switch_right: SchSymbol;
    spdt_normally_closed_switch_up: SchSymbol;
    spdt_switch_down: SchSymbol;
    spdt_switch_left: SchSymbol;
    spdt_switch_right: SchSymbol;
    spdt_switch_up: SchSymbol;
    speaker_down: {
        center: {
            x: number;
            y: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    speaker_horz: {
        center: {
            x: number;
            y: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    speaker_left: {
        center: {
            x: number;
            y: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    speaker_right: {
        center: {
            x: number;
            y: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    speaker_up: {
        center: {
            x: number;
            y: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    speaker_vert: {
        center: {
            x: number;
            y: number;
        };
        legacyVariants?: SchSymbol[];
        primitives: Primitive$1[];
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    spst_normally_closed_switch_down: SchSymbol;
    spst_normally_closed_switch_left: SchSymbol;
    spst_normally_closed_switch_right: SchSymbol;
    spst_normally_closed_switch_up: SchSymbol;
    spst_switch_down: SchSymbol;
    spst_switch_left: SchSymbol;
    spst_switch_right: SchSymbol;
    spst_switch_up: SchSymbol;
    square_wave_down: SchSymbol;
    square_wave_left: SchSymbol;
    square_wave_right: SchSymbol;
    square_wave_up: SchSymbol;
    step_recovery_diode_horz: SchSymbol;
    step_recovery_diode_vert: SchSymbol;
    tachometer_horz: SchSymbol;
    tachometer_vert: {
        primitives: Primitive$1[];
        legacyVariants?: SchSymbol[];
        center: Point$1;
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    testpoint_down: SchSymbol;
    testpoint_left: SchSymbol;
    testpoint_right: SchSymbol;
    testpoint_up: SchSymbol;
    tilted_ground_down: SchSymbol;
    tilted_ground_left: SchSymbol;
    tilted_ground_right: SchSymbol;
    tilted_ground_up: SchSymbol;
    transformer_4_winding_down: SchSymbol;
    transformer_4_winding_left: SchSymbol;
    transformer_4_winding_right: SchSymbol;
    transformer_4_winding_up: SchSymbol;
    triac_horz: SchSymbol;
    triac_vert: SchSymbol;
    tunnel_diode_horz: SchSymbol;
    tunnel_diode_vert: SchSymbol;
    unijunction_transistor_horz: SchSymbol;
    unijunction_transistor_vert: SchSymbol;
    usbc: SchSymbol;
    var_meter_horz: SchSymbol;
    var_meter_vert: SchSymbol;
    varactor_diode_horz: SchSymbol;
    varactor_diode_vert: SchSymbol;
    varistor_horz: SchSymbol;
    varistor_vert: SchSymbol;
    varmeter_horz: SchSymbol;
    varmeter_vert: {
        primitives: Primitive$1[];
        legacyVariants?: SchSymbol[];
        center: Point$1;
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    vcc_down: SchSymbol;
    vcc_left: SchSymbol;
    vcc_right: SchSymbol;
    vcc_up: SchSymbol;
    volt_meter_horz: SchSymbol;
    volt_meter_vert: SchSymbol;
    watt_hour_meter_horz: SchSymbol;
    watt_hour_meter_vert: {
        primitives: Primitive$1[];
        legacyVariants?: SchSymbol[];
        center: Point$1;
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    wattmeter_horz: SchSymbol;
    wattmeter_vert: {
        primitives: Primitive$1[];
        legacyVariants?: SchSymbol[];
        center: Point$1;
        ports: Port$1[];
        size: {
            width: number;
            height: number;
        };
    };
    zener_diode_down: SchSymbol;
    zener_diode_horz: SchSymbol;
    zener_diode_left: SchSymbol;
    zener_diode_right: SchSymbol;
    zener_diode_sm_down: SchSymbol;
    zener_diode_sm_left: SchSymbol;
    zener_diode_sm_right: SchSymbol;
    zener_diode_sm_up: SchSymbol;
    zener_diode_up: SchSymbol;
    zener_diode_vert: SchSymbol;
    zener_diode_xs_down: SchSymbol;
    zener_diode_xs_left: SchSymbol;
    zener_diode_xs_right: SchSymbol;
    zener_diode_xs_up: SchSymbol;
};

type BaseSymbolName = "ac_voltmeter" | "and_gate" | "avalanche_diode" | "avalanche_diode_sm" | "avalanche_diode_xs" | "backward_diode" | "battery" | "boxresistor" | "boxresistor_sm" | "boxresistor_small" | "boxresistor_xs" | "bridged_ground" | "capacitor" | "capacitor_polarized" | "capacitor_sm" | "capacitor_xs" | "constant_current_diode" | "crystal_4pin" | "crystal" | "current_source" | "darlington_pair_transistor" | "dc_ammeter" | "dc_voltmeter" | "diac" | "digital_ground" | "diode" | "diode_sm" | "diode_xs" | "dpdt_normally_closed_switch" | "dpdt_switch" | "dpst_normally_closed_switch" | "dpst_switch" | "dual_series_schottky_diode" | "ferrite_bead" | "filled_diode" | "frequency_meter" | "fuse" | "ground" | "gunn_diode" | "icled" | "igbt_transistor" | "illuminated_push_button_normally_open" | "inductor" | "laser_diode" | "led" | "led_sm" | "led_xs" | "light_dependent_resistor" | "mosfet_depletion_normally_on" | "mushroom_head_normally_open_momentary" | "n_channel_d_mosfet_transistor" | "n_channel_e_mosfet_transistor" | "njfet_transistor" | "not_connected" | "npn_bipolar_transistor" | "opamp_no_power" | "opamp_with_power" | "p_channel_d_mosfet_transistor" | "p_channel_e_mosfet_transistor" | "photodiode" | "phototransistor_optocoupler" | "pjfet_transistor" | "pnp_bipolar_transistor" | "potentiometer" | "potentiometer2" | "potentiometer3" | "power_factor_meter" | "push_button_normally_closed_momentary" | "push_button_normally_open_momentary" | "rail" | "rectifier_diode" | "resistor" | "resistor_sm" | "resistor_xs" | "resonator" | "schmitt_trigger_inverter" | "schottky_diode" | "silicon_controlled_rectifier" | "solderjumper2_bridged12" | "solderjumper2" | "solderjumper3_bridged12" | "solderjumper3_bridged123" | "solderjumper3_bridged23" | "solderjumper3" | "spdt_normally_closed_switch" | "spdt_switch" | "speaker" | "spst_normally_closed_switch" | "spst_switch" | "square_wave" | "step_recovery_diode" | "tachometer" | "testpoint" | "tilted_ground" | "transformer_4_winding" | "triac" | "tunnel_diode" | "unijunction_transistor" | "usbc" | "var_meter" | "varactor_diode" | "varistor" | "varmeter" | "vcc" | "volt_meter" | "watt_hour_meter" | "wattmeter" | "zener_diode" | "zener_diode_sm" | "zener_diode_xs";

/**
 * Utility for easier autocomplete:
 *
 * ```ts
 * BASE_SYMBOLS.boxresistor // "boxresistor"
 * ```
 */
declare const BASE_SYMBOLS: Record<BaseSymbolName, BaseSymbolName>;

export { BASE_SYMBOLS, type BaseSymbolName, type BoxPrimitive$1 as BoxPrimitive, type CirclePrimitive$1 as CirclePrimitive, type PathPrimitive$1 as PathPrimitive, type SchSymbol$1 as SchSymbol, type TextPrimitive$1 as TextPrimitive, getInnerSvg, getSvg, resizeSymbol, _default as symbols };
