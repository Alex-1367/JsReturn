' Custom iterator class
Public Class RangeIterator
    Implements IEnumerable(Of Integer)
    Implements IEnumerator(Of Integer)
    
    Private ReadOnly _start As Integer
    Private ReadOnly _end As Integer
    Private _current As Integer
    Private _disposed As Boolean = False
    
    Public Sub New(start As Integer, endVal As Integer)
        _start = start
        _end = endVal
        _current = start - 1
    End Sub
    
    ' IEnumerator.Current (non-generic)
    Public ReadOnly Property Current As Object Implements IEnumerator.Current
        Get
            Return _current
        End Get
    End Property
    
    ' IEnumerator(Of T).Current (generic)
    Public ReadOnly Property CurrentGeneric As Integer Implements IEnumerator(Of Integer).Current
        Get
            Return _current
        End Get
    End Property
    
    ' MoveNext - advances to next item
    Public Function MoveNext() As Boolean Implements IEnumerator.MoveNext
        If _current < _end Then
            _current += 1
            Return True
        End If
        Return False
    End Function
    
    ' Reset - resets iterator
    Public Sub Reset() Implements IEnumerator.Reset
        _current = _start - 1
    End Sub
    
    ' GetEnumerator - returns itself as enumerator
    Public Function GetEnumerator() As IEnumerator(Of Integer) Implements IEnumerable(Of Integer).GetEnumerator
        Return Me
    End Function
    
    ' Non-generic GetEnumerator
    Private Function GetEnumerator1() As IEnumerator Implements IEnumerable.GetEnumerator
        Return Me
    End Function
    
    ' Dispose - cleanup
    Protected Overridable Sub Dispose(disposing As Boolean)
        If Not _disposed Then
            If disposing Then
                ' Clean managed resources
            End If
            _disposed = True
        End If
    End Sub
    
    Public Sub Dispose() Implements IDisposable.Dispose
        Dispose(True)
        GC.SuppressFinalize(Me)
    End Sub
End Class

' Factory function to create range iterator
Function CreateRangeIterator(start As Integer, endVal As Integer) As RangeIterator
    Return New RangeIterator(start, endVal)
End Function

' Usage
Sub Main()
    Dim customIterator As RangeIterator = CreateRangeIterator(5, 10)
    
    ' Method 1: Using For Each (cleanest)
    For Each value As Integer In customIterator
        Console.WriteLine(value)
    Next
    
    ' Method 2: Manual enumeration (closest to original JavaScript)
    Dim manualIterator As RangeIterator = CreateRangeIterator(5, 10)
    
    Dim enumerator = manualIterator.GetEnumerator()
    
    While enumerator.MoveNext()
        Console.WriteLine(enumerator.Current)
    End While
    
    ' Method 3: Similar to JavaScript next() pattern
    Dim jsStyleIterator As RangeIterator = CreateRangeIterator(5, 10)
    Dim jsEnumerator = jsStyleIterator.GetEnumerator()
    
    jsEnumerator.MoveNext()
    Console.WriteLine(jsEnumerator.Current) ' 5
    jsEnumerator.MoveNext()
    Console.WriteLine(jsEnumerator.Current) ' 6
    jsEnumerator.MoveNext()
    Console.WriteLine(jsEnumerator.Current) ' 7
    jsEnumerator.MoveNext()
    Console.WriteLine(jsEnumerator.Current) ' 8
    jsEnumerator.MoveNext()
    Console.WriteLine(jsEnumerator.Current) ' 9
    jsEnumerator.MoveNext()
    Console.WriteLine(jsEnumerator.Current) ' 10
End Sub