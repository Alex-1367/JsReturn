Module AllTypedArrays
    Sub Main()
        ' UInt8 (Byte) - 0 to 255
        Dim uint8Array As Byte() = New Byte() {0, 128, 255}
        
        ' Int8 (SByte) - -128 to 127
        Dim int8Array As SByte() = New SByte() {-128, 0, 127}
        
        ' UInt16 (UShort) - 0 to 65535
        Dim uint16Array As UShort() = New UShort() {0, 32768, 65535}
        
        ' Int16 (Short) - -32768 to 32767
        Dim int16Array As Short() = New Short() {-32768, 0, 32767}
        
        ' UInt32 (UInteger) - 0 to 4294967295
        Dim uint32Array As UInteger() = New UInteger() {0, 2147483648, 4294967295}
        
        ' Int32 (Integer) - -2147483648 to 2147483647
        Dim int32Array As Integer() = New Integer() {-2147483648, 0, 2147483647}
        
        ' Float32 (Single) - 32-bit floating point
        Dim float32Array As Single() = New Single() {3.14F, 2.718F, 1.414F}
        
        ' Float64 (Double) - 64-bit floating point
        Dim float64Array As Double() = New Double() {3.14159, 2.71828, 1.41421}
        
        ' Display examples
        Console.WriteLine("Int16 Array (Short):")
        For Each value As Short In int16Array
            Console.Write($"{value} ")
        Next
        Console.WriteLine()
        
        Console.WriteLine("Float64 Array (Double):")
        For Each value As Double In float64Array
            Console.Write($"{value} ")
        Next
        Console.WriteLine()
    End Sub
End Module