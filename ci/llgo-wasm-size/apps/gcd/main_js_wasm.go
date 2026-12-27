package main

// Take inputs and return the result through imports so the linker must
// preserve the calculation even without a console or a file system.

//go:wasmimport bench sample
func sample() uint32

//go:wasmimport bench publish
func publish(result uint32)

func main() {
	a, b := sample(), sample()
	for b != 0 {
		a, b = b, a%b
	}
	publish(a)
}
