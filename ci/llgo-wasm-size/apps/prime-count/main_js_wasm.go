package main

//go:wasmimport bench sample
func sample() uint32

//go:wasmimport bench publish
func publish(result uint32)

func main() {
	limit := sample() & 0xffff
	var count uint32
next:
	for n := uint32(2); n <= limit; n++ {
		for d := uint32(2); d*d <= n; d++ {
			if n%d == 0 {
				continue next
			}
		}
		count++
	}
	publish(count)
}
