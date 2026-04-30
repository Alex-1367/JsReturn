' Function returning function that returns iterator (generator)
Function CreateDataStream() As Func(Of Func(Of IEnumerable(Of Integer)))
    Return Function() As Func(Of IEnumerable(Of Integer))
        Return Function() As IEnumerable(Of Integer)
                   Return GetNumbers()
               End Function
    End Function
End Function

' Helper generator function
Iterator Function GetNumbers() As IEnumerable(Of Integer)
    Yield 1
    Yield 2
    Yield 3
    Yield 4
    Yield 5
End Function

' Usage
Sub Main()
    Dim stream = CreateDataStream()()()
    
    ' Using For Each (simplest)
    For Each value As Integer In stream
        Console.WriteLine(value) ' 1, 2, 3, 4, 5
    Next
    
    ' Or manual enumeration (closest to JavaScript's next())
    Dim enumerator = stream.GetEnumerator()
    enumerator.MoveNext()
    Console.WriteLine(enumerator.Current) ' 1
End Sub