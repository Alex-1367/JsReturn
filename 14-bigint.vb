' not really equvalnt of JS bigInt, because JS bigint is unlimited
Imports System.Numerics

Module BigIntExample
    Function CalculateLargeNumber() As BigInteger
        Return BigInteger.Parse("9007199254740991")
    End Function
    
    Sub Main()
        Dim result As BigInteger = CalculateLargeNumber() + 1
        Console.WriteLine(result) ' 9007199254740992
        
        ' Alternative: Using literal (VB.NET doesn't have BigInt literals like JavaScript)
        Dim bigNumber As BigInteger = 9007199254740991
        Console.WriteLine(bigNumber + 1) ' 9007199254740992
    End Sub
End Module