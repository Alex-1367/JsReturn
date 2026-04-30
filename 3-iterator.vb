' Generator function (returns iterator)
Iterator Function CountUpTo(max As Integer) As IEnumerable(Of Integer)
    For i As Integer = 1 To max
        Yield i
    Next
End Function

' Usage
Sub Main()
    Dim iterator As IEnumerable(Of Integer) = CountUpTo(3)
    
    For Each value As Integer In iterator
        Console.WriteLine(value)
    Next
    
    ' Or using GetEnumerator manually:
    Dim enumerator = CountUpTo(3).GetEnumerator()
    enumerator.MoveNext()
    Console.WriteLine(enumerator.Current) ' 1
    enumerator.MoveNext()
    Console.WriteLine(enumerator.Current) ' 2
    enumerator.MoveNext()
    Console.WriteLine(enumerator.Current) ' 3
End Sub