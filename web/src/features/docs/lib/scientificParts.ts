const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

export function scientificParts(value: number): { mantissa: number; exponent: string } {
	const [mantissa = '0', exponent = '0'] = value.toExponential(1).split('e');
	const digits = String(Math.abs(Number(exponent))).replaceAll(
		/\d/gu,
		(digit) => SUPERSCRIPTS[Number(digit)] ?? digit,
	);
	return { mantissa: Number(mantissa), exponent: `${Number(exponent) < 0 ? '⁻' : ''}${digits}` };
}
